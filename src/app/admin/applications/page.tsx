"use client";

import React, { useState, useMemo } from 'react';
import { App, Button, Col, Flex, Form, Row } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, DeleteOutlined, SettingOutlined } from '@ant-design/icons';
import { useGetApplicationsQuery, useGetTenantsQuery, useAddApplicationMutation } from '@/store/api';
import type { Application } from '@/types';
import PageHeader from '@/components/common/PageHeader';
import StatCardRow from '@/components/common/StatCard';
import SearchFilterBar from '@/components/common/SearchFilterBar';
import ApplicationCard from '@/features/admin/components/ApplicationCard';
import CreateApplicationModal from '@/features/admin/components/CreateApplicationModal';

export default function ApplicationsPage() {
  const { data: applications = [] } = useGetApplicationsQuery();
  const { data: tenants = [] } = useGetTenantsQuery();
  const [addApp] = useAddApplicationMutation();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#1890ff');
  const [form] = Form.useForm();

  const filtered = useMemo(
    () => applications.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase())),
    [applications, search],
  );

  const handleCreate = () => {
    form.validateFields().then(async (values) => {
      await addApp({ ...values, color: selectedColor });
      message.success(`${values.name} created`);
      setModalOpen(false);
      form.resetFields();
      setSelectedColor('#1890ff');
    });
  };

  const handleDelete = (app: Application) => {
    modal.confirm({ title: `Delete "${app.name}"?`, okText: 'Delete', okType: 'danger', onOk: () => message.success(`${app.name} deleted`) });
  };

  const getActions = (app: Application) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
      { key: 'configure', icon: <SettingOutlined />, label: 'Configure' },
      { type: 'divider' as const },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'delete') handleDelete(app);
      else message.info(`${key} coming soon`);
    },
  });

  const stats = [
    { title: 'Applications', value: applications.length, color: '#1890ff' },
    { title: 'Active Tenants', value: tenants.filter((t) => t.status === 'active').length, color: '#52c41a' },
    { title: 'Deployments', value: applications.reduce((s, a) => s + a.activeTenants, 0), color: '#722ed1' },
  ];

  return (
    <Flex vertical gap={20}>
      <PageHeader
        title="Applications"
        subtitle="Manage platform applications and tenant access"
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none' }}>
            New Application
          </Button>
        }
      />

      <StatCardRow items={stats} />

      <SearchFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search applications..."
        searchWidth={360}
      />

      <Row gutter={[20, 20]}>
        {filtered.map((app, i) => (
          <Col xs={24} sm={12} lg={8} key={app.id}>
            <ApplicationCard app={app} menuProps={getActions(app)} index={i} />
          </Col>
        ))}
      </Row>

      <CreateApplicationModal
        open={modalOpen}
        onOk={handleCreate}
        onCancel={() => { setModalOpen(false); form.resetFields(); setSelectedColor('#1890ff'); }}
        form={form}
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
      />
    </Flex>
  );
}

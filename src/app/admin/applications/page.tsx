"use client";

import React, { useState, useMemo } from 'react';
import {
  App, Button, Card, Col, Dropdown, Flex, Form, Input, Modal, Row, Statistic, Tag, Typography,
} from 'antd';
import { PlusOutlined, SearchOutlined, AppstoreOutlined, MoreOutlined, EyeOutlined, EditOutlined, DeleteOutlined, SettingOutlined, TeamOutlined } from '@ant-design/icons';
import { useGetApplicationsQuery, useGetTenantsQuery, useAddApplicationMutation } from '../../../store/api';
import type { Application } from '../../../lib/types';

const { Title, Text, Paragraph } = Typography;

const brandColors = [
  { value: '#1890ff', label: 'Blue' }, { value: '#52c41a', label: 'Green' }, { value: '#722ed1', label: 'Purple' },
  { value: '#fa8c16', label: 'Orange' }, { value: '#eb2f96', label: 'Pink' }, { value: '#08979c', label: 'Cyan' },
];

export default function ApplicationsPage() {
  const { data: applications = [] } = useGetApplicationsQuery();
  const { data: tenants = [] } = useGetTenantsQuery();
  const [addApp] = useAddApplicationMutation();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#1890ff');
  const [form] = Form.useForm();

  const filtered = useMemo(() => applications.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase())), [applications, search]);

  const handleCreate = () => {
    form.validateFields().then(async (values) => {
      await addApp({ ...values, color: selectedColor });
      message.success(`${values.name} created`);
      setModalOpen(false); form.resetFields(); setSelectedColor('#1890ff');
    });
  };

  const handleDelete = (app: Application) => {
    modal.confirm({ title: `Delete "${app.name}"?`, okText: 'Delete', okType: 'danger', onOk: () => message.success(`${app.name} deleted`) });
  };

  const getActions = (app: Application) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View' }, { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
      { key: 'configure', icon: <SettingOutlined />, label: 'Configure' },
      { type: 'divider' as const }, { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }: { key: string }) => { if (key === 'delete') handleDelete(app); else message.info(`${key} coming soon`); },
  });

  const stats = [
    { title: 'Applications', value: applications.length, color: '#1890ff', gradient: 'linear-gradient(135deg, #e6f7ff, #bae7ff)' },
    { title: 'Active Tenants', value: tenants.filter((t) => t.status === 'active').length, color: '#52c41a', gradient: 'linear-gradient(135deg, #f6ffed, #d9f7be)' },
    { title: 'Deployments', value: applications.reduce((s, a) => s + a.activeTenants, 0), color: '#722ed1', gradient: 'linear-gradient(135deg, #f9f0ff, #efdbff)' },
  ];

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
          <div><Title level={3} style={{ margin: 0 }}>Applications</Title><Text style={{ color: '#8c8c8c' }}>Manage platform applications and tenant access</Text></div>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none', flexShrink: 0 }}>New Application</Button>
        </Flex>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={24} sm={8} key={s.title}>
            <Card className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`} variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}>
              <Statistic title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{s.title}</span>} value={s.value} styles={{ content: { fontSize: 32, fontWeight: 700, color: s.color } }} />
            </Card>
          </Col>
        ))}
      </Row>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-300">
        <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search applications..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 360 }} allowClear />
      </Card>

      <Row gutter={[20, 20]}>
        {filtered.map((app, i) => (
          <Col xs={24} sm={12} lg={8} key={app.id}>
            <Card className={`app-card animate-fade-in-up delay-${Math.min((i + 3) * 100, 500)}`} variant="borderless" style={{ height: '100%', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, borderTop: `3px solid ${app.color}` }} styles={{ body: { padding: 24 } }}>
              <Flex justify="space-between" align="flex-start" style={{ marginBottom: 16 }}>
                <div style={{ width: 52, height: 52, background: `linear-gradient(135deg, ${app.color}, ${app.color}aa)`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px ${app.color}33` }}>
                  <AppstoreOutlined style={{ fontSize: 24, color: '#fff' }} />
                </div>
                <Dropdown menu={getActions(app)} trigger={['click']}><Button type="text" icon={<MoreOutlined />} /></Dropdown>
              </Flex>
              <Title level={5} style={{ margin: '0 0 8px' }}>{app.name}</Title>
              <Paragraph style={{ color: '#595959', fontSize: 13, marginBottom: 16 }} ellipsis={{ rows: 2 }}>{app.description}</Paragraph>
              <Flex gap={8} style={{ marginBottom: 16 }}>
                <Flex align="center" gap={6} style={{ flex: 1, padding: '8px 12px', background: '#f5f5f5', borderRadius: 8 }}>
                  <TeamOutlined style={{ color: '#595959' }} />
                  <div><Text strong style={{ fontSize: 16 }}>{app.activeTenants}</Text><Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>Tenants</Text></div>
                </Flex>
                <Flex align="center" gap={6} style={{ flex: 1, padding: '8px 12px', background: 'linear-gradient(135deg, #f6ffed, #d9f7be)', borderRadius: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#52c41a', flexShrink: 0 }} />
                  <div><Text strong style={{ fontSize: 13, color: '#52c41a' }}>Active</Text><Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>Status</Text></div>
                </Flex>
              </Flex>
              <Button block>Manage Access</Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal title="Create Application" open={modalOpen} onOk={handleCreate} onCancel={() => { setModalOpen(false); form.resetFields(); setSelectedColor('#1890ff'); }} okText="Create" width={520} destroyOnHide>
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Name" name="name" rules={[{ required: true }]}><Input placeholder="e.g. Project Tracker" /></Form.Item>
          <Form.Item label="Description" name="description" rules={[{ required: true }]}><Input.TextArea rows={3} placeholder="Describe application..." /></Form.Item>
          <Form.Item label="Brand Color">
            <Flex gap={8} wrap="wrap">
              {brandColors.map((c) => (
                <div key={c.value} onClick={() => setSelectedColor(c.value)} style={{ width: 40, height: 40, background: c.value, borderRadius: 10, cursor: 'pointer', border: selectedColor === c.value ? '3px solid #262626' : '3px solid transparent', transition: 'all 0.2s', boxShadow: selectedColor === c.value ? `0 2px 8px ${c.value}55` : 'none' }} title={c.label} />
              ))}
            </Flex>
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
}

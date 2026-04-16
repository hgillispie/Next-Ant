"use client";

import React, { useState } from 'react';
import {
  App,
  Button,
  Card,
  Col,
  Dropdown,
  Flex,
  Form,
  Input,
  Modal,
  Row,
  Statistic,
  Tag,
  Typography,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  AppstoreOutlined,
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SettingOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';
import type { Application } from '../../../lib/types';

const { Title, Text, Paragraph } = Typography;

const brandColors = [
  { value: '#1890ff', label: 'Blue' },
  { value: '#52c41a', label: 'Green' },
  { value: '#722ed1', label: 'Purple' },
  { value: '#fa8c16', label: 'Orange' },
  { value: '#eb2f96', label: 'Pink' },
  { value: '#08979c', label: 'Cyan' },
];

export default function ApplicationsPage() {
  const { applications, tenants, addApplication } = useAppContext();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#1890ff');
  const [form] = Form.useForm();

  const filteredApps = applications.filter((app) =>
    app.name.toLowerCase().includes(search.toLowerCase()) ||
    app.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateApp = () => {
    form.validateFields().then((values) => {
      const newApp: Application = {
        id: `app-${Date.now()}`,
        name: values.name,
        description: values.description,
        color: selectedColor,
        activeTenants: 0,
        status: 'active',
      };
      addApplication(newApp);
      message.success(`${values.name} has been created`);
      setModalOpen(false);
      form.resetFields();
      setSelectedColor('#1890ff');
    });
  };

  const handleDelete = (app: Application) => {
    modal.confirm({
      title: `Delete "${app.name}"?`,
      content: 'This will revoke access for all tenants and users of this application.',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => message.success(`${app.name} deleted`),
    });
  };

  const getAppActions = (app: Application) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View Details' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit Application' },
      { key: 'configure', icon: <SettingOutlined />, label: 'Configure' },
      { type: 'divider' as const },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'delete') handleDelete(app);
      else message.info(`${key} action coming soon`);
    },
  });

  const summaryStats = [
    {
      title: 'Total Applications',
      value: applications.length,
      change: '+1 this month',
      color: '#1890ff',
      bg: '#e6f4ff',
    },
    {
      title: 'Active Tenants',
      value: tenants.filter((t) => t.status === 'active').length,
      change: 'Across all apps',
      color: '#52c41a',
      bg: '#f6ffed',
    },
    {
      title: 'Total Deployments',
      value: applications.reduce((sum, app) => sum + app.activeTenants, 0),
      change: 'App-tenant pairs',
      color: '#722ed1',
      bg: '#f9f0ff',
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>Applications</Title>
          <Text style={{ color: '#8c8c8c' }}>Manage platform applications and tenant access</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ flexShrink: 0 }}>
          New Application
        </Button>
      </Flex>

      {/* Stats */}
      <Row gutter={[24, 24]}>
        {summaryStats.map((stat) => (
          <Col xs={24} sm={8} key={stat.title}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Statistic
                title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{stat.title}</span>}
                value={stat.value}
                styles={{ content: { fontSize: 32, fontWeight: 700, color: stat.color } }}
                suffix={
                  <Tag color={stat.bg.replace('#', '').length === 6 ? undefined : 'default'} style={{ marginLeft: 8, fontSize: 11 }}>
                    {stat.change}
                  </Tag>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Search */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Input
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          placeholder="Search applications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: 400 }}
          allowClear
        />
      </Card>

      {/* Apps grid */}
      <Row gutter={[24, 24]}>
        {filteredApps.map((app) => (
          <Col xs={24} sm={12} lg={8} key={app.id}>
            <Card
              className="app-card"
              variant="borderless"
              style={{ height: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', borderTop: `3px solid ${app.color}` }}
              styles={{ body: { padding: 24 } }}
            >
              {/* App header */}
              <Flex justify="space-between" align="flex-start" style={{ marginBottom: 16 }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    background: app.color,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AppstoreOutlined style={{ fontSize: 24, color: '#fff' }} />
                </div>
                <Dropdown menu={getAppActions(app)} trigger={['click']} placement="bottomRight">
                  <Button type="text" icon={<MoreOutlined />} />
                </Dropdown>
              </Flex>

              {/* Name & description */}
              <Title level={5} style={{ margin: '0 0 8px' }}>{app.name}</Title>
              <Paragraph
                style={{ color: '#595959', fontSize: 13, marginBottom: 16 }}
                ellipsis={{ rows: 2 }}
              >
                {app.description}
              </Paragraph>

              {/* Info boxes */}
              <Flex gap={8} style={{ marginBottom: 16 }}>
                <Flex
                  align="center"
                  gap={6}
                  style={{ flex: 1, padding: '8px 12px', background: '#f5f5f5', borderRadius: 8 }}
                >
                  <TeamOutlined style={{ color: '#595959' }} />
                  <div>
                    <Text strong style={{ fontSize: 16 }}>{app.activeTenants}</Text>
                    <Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>
                      Tenants
                    </Text>
                  </div>
                </Flex>
                <Flex
                  align="center"
                  gap={6}
                  style={{ flex: 1, padding: '8px 12px', background: '#f6ffed', borderRadius: 8 }}
                >
                  <div
                    style={{ width: 8, height: 8, borderRadius: '50%', background: '#52c41a', flexShrink: 0 }}
                  />
                  <div>
                    <Text strong style={{ fontSize: 13, color: '#52c41a' }}>Active</Text>
                    <Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>
                      Status
                    </Text>
                  </div>
                </Flex>
              </Flex>

              {/* CTA */}
              <Button block onClick={() => message.info('Manage access coming soon')}>
                Manage Access
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Create Application Modal */}
      <Modal
        title="Create New Application"
        open={modalOpen}
        onOk={handleCreateApp}
        onCancel={() => { setModalOpen(false); form.resetFields(); setSelectedColor('#1890ff'); }}
        okText="Create Application"
        width={520}
        destroyOnHide
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            label="Application Name"
            name="name"
            rules={[{ required: true, message: 'Please enter application name' }]}
          >
            <Input placeholder="e.g. Project Tracker" />
          </Form.Item>
          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter a description' }]}
          >
            <Input.TextArea rows={3} placeholder="Describe what this application does..." />
          </Form.Item>
          <Form.Item label="Brand Color">
            <Flex gap={8} wrap="wrap">
              {brandColors.map((c) => (
                <div
                  key={c.value}
                  onClick={() => setSelectedColor(c.value)}
                  style={{
                    width: 36,
                    height: 36,
                    background: c.value,
                    borderRadius: 8,
                    cursor: 'pointer',
                    border: selectedColor === c.value ? '3px solid #262626' : '3px solid transparent',
                    transition: 'border-color 0.15s',
                  }}
                  title={c.label}
                />
              ))}
            </Flex>
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
}

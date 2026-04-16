"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  App,
  Avatar,
  Button,
  Card,
  Checkbox,
  Col,
  Dropdown,
  Empty,
  Flex,
  Form,
  Input,
  Modal,
  Pagination,
  Row,
  Select,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import type { TableColumnsType } from 'antd';
import {
  PlusOutlined,
  DownloadOutlined,
  SearchOutlined,
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  ShopOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';
import type { Tenant } from '../../../lib/types';

const { Title, Text } = Typography;

const statusColors: Record<string, string> = {
  active: 'success',
  trial: 'warning',
  suspended: 'error',
};

const statusIcons: Record<string, React.ReactNode> = {
  active: <CheckCircleOutlined />,
  trial: <ClockCircleOutlined />,
  suspended: <StopOutlined />,
};

const planColors: Record<string, string> = {
  starter: 'default',
  professional: 'blue',
  enterprise: 'purple',
};

const appNameMap: Record<string, string> = {
  'app-1': 'Analytics Hub',
  'app-2': 'CRM Suite',
  'app-3': 'Security Ops',
  'app-4': 'Data Warehouse',
};

export default function TenantsPage() {
  const router = useRouter();
  const { tenants, addTenant, deleteTenant, applications } = useAppContext();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filteredTenants = tenants.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.domain.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const paginatedTenants = filteredTenants.slice((page - 1) * pageSize, page * pageSize);

  const handleDelete = (tenant: Tenant) => {
    modal.confirm({
      title: `Delete "${tenant.name}"?`,
      content: 'This will permanently remove the tenant and all associated data. This action cannot be undone.',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        deleteTenant(tenant.id);
        message.success(`${tenant.name} has been deleted`);
      },
    });
  };

  const handleCreateTenant = () => {
    form.validateFields().then((values) => {
      const newTenant: Tenant = {
        id: `tenant-${Date.now()}`,
        name: values.name,
        domain: values.domain,
        contactEmail: values.contactEmail,
        plan: values.plan,
        status: 'trial',
        users: 0,
        applications: values.applications || [],
        createdAt: new Date().toISOString().split('T')[0],
      };
      addTenant(newTenant);
      message.success(`${values.name} has been created`);
      setModalOpen(false);
      form.resetFields();
    });
  };

  const getRowActions = (tenant: Tenant): ReturnType<typeof Dropdown>['props']['menu'] => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View Details' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit Tenant' },
      { type: 'divider' },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }) => {
      if (key === 'view') router.push(`/admin/tenants/${tenant.id}`);
      if (key === 'delete') handleDelete(tenant);
    },
  });

  const columns: TableColumnsType<Tenant> = [
    {
      title: 'Tenant',
      key: 'name',
      render: (_, record) => (
        <Flex align="center" gap={10}>
          <Avatar style={{ background: '#1890ff', flexShrink: 0 }}>
            {record.name.charAt(0)}
          </Avatar>
          <div>
            <Text
              strong
              style={{ display: 'block', cursor: 'pointer', color: '#1890ff' }}
              onClick={() => router.push(`/admin/tenants/${record.id}`)}
            >
              {record.name}
            </Text>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{record.domain}</Text>
          </div>
        </Flex>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={statusColors[status]} icon={statusIcons[status]}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Plan',
      dataIndex: 'plan',
      key: 'plan',
      render: (plan: string) => (
        <Tag color={planColors[plan]}>{plan.charAt(0).toUpperCase() + plan.slice(1)}</Tag>
      ),
    },
    {
      title: 'Users',
      dataIndex: 'users',
      key: 'users',
      sorter: (a, b) => a.users - b.users,
      render: (count: number) => <Text>{count.toLocaleString()}</Text>,
    },
    {
      title: 'Applications',
      dataIndex: 'applications',
      key: 'applications',
      render: (apps: string[]) => (
        <Flex gap={4} wrap="wrap">
          {apps.slice(0, 2).map((appId) => (
            <Tag key={appId} style={{ fontSize: 11, margin: 0 }}>
              {appNameMap[appId] || appId}
            </Tag>
          ))}
          {apps.length > 2 && (
            <Tag style={{ fontSize: 11, margin: 0 }}>+{apps.length - 2}</Tag>
          )}
        </Flex>
      ),
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => (
        <Text style={{ fontSize: 13, color: '#595959' }}>
          {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </Text>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 48,
      render: (_, record) => (
        <Dropdown menu={getRowActions(record)} trigger={['click']} placement="bottomRight">
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  const summaryStats = [
    {
      title: 'Total Tenants',
      value: tenants.length,
      icon: <ShopOutlined style={{ fontSize: 20, color: '#1890ff' }} />,
      bg: '#e6f4ff',
    },
    {
      title: 'Active Tenants',
      value: tenants.filter((t) => t.status === 'active').length,
      icon: <CheckCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />,
      bg: '#f6ffed',
    },
    {
      title: 'Trial Tenants',
      value: tenants.filter((t) => t.status === 'trial').length,
      icon: <ClockCircleOutlined style={{ fontSize: 20, color: '#faad14' }} />,
      bg: '#fffbe6',
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>Tenants</Title>
          <Text style={{ color: '#8c8c8c' }}>Manage all tenant organizations on the platform</Text>
        </div>
        <Flex gap={8} style={{ flexShrink: 0 }}>
          <Button icon={<DownloadOutlined />}>Export</Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Add Tenant
          </Button>
        </Flex>
      </Flex>

      {/* Stats */}
      <Row gutter={[24, 24]}>
        {summaryStats.map((stat) => (
          <Col xs={24} sm={8} key={stat.title}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Flex align="center" gap={16}>
                <div style={{ width: 44, height: 44, background: stat.bg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <Statistic
                  title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{stat.title}</span>}
                  value={stat.value}
                  styles={{ content: { fontSize: 28, fontWeight: 700 } }}
                />
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Filters */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex gap={12} wrap="wrap">
          <Input
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Search tenants by name or domain..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ width: 300 }}
            allowClear
          />
          <Select
            value={statusFilter}
            onChange={(v) => { setStatusFilter(v); setPage(1); }}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'trial', label: 'Trial' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
        </Flex>
      </Card>

      {/* Table */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Table
          dataSource={paginatedTenants}
          columns={columns}
          rowKey="id"
          pagination={false}
          scroll={{ x: 700 }}
          locale={{
            emptyText: (
              <Empty description="No tenants found" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ),
          }}
        />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination
            current={page}
            pageSize={pageSize}
            total={filteredTenants.length}
            onChange={setPage}
            showTotal={(total) => `${total} tenants`}
            showSizeChanger={false}
          />
        </div>
      </Card>

      {/* Create Tenant Modal */}
      <Modal
        title="Create New Tenant"
        open={modalOpen}
        onOk={handleCreateTenant}
        onCancel={() => { setModalOpen(false); form.resetFields(); }}
        okText="Create Tenant"
        width={600}
        destroyOnHide
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Organization Name"
                name="name"
                rules={[{ required: true, message: 'Please enter organization name' }]}
              >
                <Input placeholder="Acme Corporation" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Domain"
                name="domain"
                rules={[{ required: true, message: 'Please enter domain' }]}
              >
                <Input placeholder="acme.corp" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="Contact Email"
            name="contactEmail"
            rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
          >
            <Input placeholder="admin@company.com" />
          </Form.Item>
          <Form.Item
            label="Subscription Plan"
            name="plan"
            rules={[{ required: true, message: 'Please select a plan' }]}
          >
            <Select
              placeholder="Select plan"
              options={[
                { value: 'starter', label: 'Starter' },
                { value: 'professional', label: 'Professional' },
                { value: 'enterprise', label: 'Enterprise' },
              ]}
            />
          </Form.Item>
          <Form.Item label="Application Access" name="applications">
            <Checkbox.Group>
              <Row gutter={[12, 12]}>
                {applications.map((app) => (
                  <Col span={12} key={app.id}>
                    <Card
                      size="small"
                      style={{ cursor: 'pointer', border: '1px solid #f0f0f0' }}
                      styles={{ body: { padding: '10px 14px' } }}
                    >
                      <Checkbox value={app.id}>
                        <Flex align="center" gap={8}>
                          <div style={{ width: 24, height: 24, background: app.color, borderRadius: 6, flexShrink: 0 }} />
                          <Text style={{ fontSize: 13 }}>{app.name}</Text>
                        </Flex>
                      </Checkbox>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
}

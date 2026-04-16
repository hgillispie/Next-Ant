"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  App,
  Avatar,
  Button,
  Card,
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
  SearchOutlined,
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  StopOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  MinusCircleOutlined,
  MailOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';
import type { User } from '../../../lib/types';

const { Title, Text } = Typography;

const statusColors: Record<string, string> = {
  active: 'success',
  inactive: 'default',
  suspended: 'error',
};

const statusIcons: Record<string, React.ReactNode> = {
  active: <CheckCircleOutlined />,
  inactive: <MinusCircleOutlined />,
  suspended: <CloseCircleOutlined />,
};

const roleColors: Record<string, string> = {
  'Super Admin': 'purple',
  'Tenant Admin': 'blue',
  'User': 'default',
};

const appNameMap: Record<string, string> = {
  'app-1': 'Analytics',
  'app-2': 'CRM',
  'app-3': 'Security',
  'app-4': 'Data WH',
};

export default function UsersPage() {
  const router = useRouter();
  const { users, tenants, addUser, deleteUser } = useAppContext();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tenantFilter, setTenantFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    const matchTenant = tenantFilter === 'all' || u.tenantId === tenantFilter;
    return matchSearch && matchStatus && matchTenant;
  });

  const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

  const handleDelete = (user: User) => {
    modal.confirm({
      title: `Delete "${user.name}"?`,
      content: 'This action will permanently remove this user account.',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        deleteUser(user.id);
        message.success(`${user.name} has been deleted`);
      },
    });
  };

  const handleCreateUser = () => {
    form.validateFields().then((values) => {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: values.name,
        email: values.email,
        tenantId: values.tenantId,
        role: values.role,
        status: 'active',
        appAccess: [],
        createdAt: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0],
      };
      addUser(newUser);
      message.success(`${values.name} has been created`);
      setModalOpen(false);
      form.resetFields();
    });
  };

  const getRowActions = (user: User) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View Profile' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit User' },
      { key: 'suspend', icon: <StopOutlined />, label: 'Suspend Access' },
      { type: 'divider' as const },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete User', danger: true },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'view') router.push(`/admin/users/${user.id}`);
      if (key === 'delete') handleDelete(user);
      if (key === 'suspend') message.info(`${user.name} suspended`);
    },
  });

  const getTenantName = (tenantId: string) => {
    if (tenantId === 'system') return 'Platform';
    return tenants.find((t) => t.id === tenantId)?.name || tenantId;
  };

  const columns: TableColumnsType<User> = [
    {
      title: 'User',
      key: 'user',
      render: (_, record) => (
        <Flex align="center" gap={10}>
          <Avatar style={{ background: '#1890ff', flexShrink: 0 }}>
            {record.name.split(' ').map((n) => n[0]).join('')}
          </Avatar>
          <div>
            <Text
              strong
              style={{ display: 'block', cursor: 'pointer', color: '#1890ff', fontSize: 14 }}
              onClick={() => router.push(`/admin/users/${record.id}`)}
            >
              {record.name}
            </Text>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{record.email}</Text>
          </div>
        </Flex>
      ),
    },
    {
      title: 'Tenant',
      key: 'tenant',
      render: (_, record) => (
        <Tag color="blue" style={{ fontSize: 12 }}>
          {getTenantName(record.tenantId)}
        </Tag>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={roleColors[role]} style={{ fontSize: 12 }}>
          {role}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={statusColors[status]} icon={statusIcons[status]} style={{ fontSize: 12 }}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActive',
      key: 'lastActive',
      responsive: ['md'],
      sorter: (a, b) => new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime(),
      render: (date: string) => (
        <Text style={{ fontSize: 13, color: '#595959' }}>
          {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </Text>
      ),
    },
    {
      title: 'App Access',
      key: 'appAccess',
      responsive: ['lg'],
      render: (_, record) => (
        <Flex gap={4} wrap="wrap">
          {record.appAccess.slice(0, 2).map((access) => (
            <Tag key={access.appId} style={{ fontSize: 11, margin: 0 }}>
              {appNameMap[access.appId] || access.appId}
            </Tag>
          ))}
          {record.appAccess.length > 2 && (
            <Tag style={{ fontSize: 11, margin: 0 }}>+{record.appAccess.length - 2}</Tag>
          )}
        </Flex>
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
    { title: 'Total Users', value: users.length, icon: <TeamOutlined style={{ fontSize: 20, color: '#1890ff' }} />, bg: '#e6f4ff' },
    { title: 'Active Users', value: users.filter((u) => u.status === 'active').length, icon: <CheckCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />, bg: '#f6ffed' },
    { title: 'Inactive Users', value: users.filter((u) => u.status === 'inactive').length, icon: <MinusCircleOutlined style={{ fontSize: 20, color: '#8c8c8c' }} />, bg: '#f5f5f5' },
    { title: 'Suspended', value: users.filter((u) => u.status === 'suspended').length, icon: <CloseCircleOutlined style={{ fontSize: 20, color: '#ff4d4f' }} />, bg: '#fff1f0' },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>Users</Title>
          <Text style={{ color: '#8c8c8c' }}>Manage platform users across all tenants</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ flexShrink: 0 }}>
          Add User
        </Button>
      </Flex>

      {/* Stats */}
      <Row gutter={[24, 24]}>
        {summaryStats.map((stat) => (
          <Col xs={12} sm={6} key={stat.title}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Flex align="center" gap={12}>
                <div style={{ width: 44, height: 44, background: stat.bg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <Statistic
                  title={<span style={{ fontSize: 12, color: '#8c8c8c' }}>{stat.title}</span>}
                  value={stat.value}
                  styles={{ content: { fontSize: 24, fontWeight: 700 } }}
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
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ width: 280 }}
            allowClear
          />
          <Select
            value={statusFilter}
            onChange={(v) => { setStatusFilter(v); setPage(1); }}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
          <Select
            value={tenantFilter}
            onChange={(v) => { setTenantFilter(v); setPage(1); }}
            style={{ width: 180 }}
            options={[
              { value: 'all', label: 'All Tenants' },
              { value: 'system', label: 'Platform (System)' },
              ...tenants.map((t) => ({ value: t.id, label: t.name })),
            ]}
          />
        </Flex>
      </Card>

      {/* Table */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Table
          dataSource={paginatedUsers}
          columns={columns}
          rowKey="id"
          pagination={false}
          scroll={{ x: 700 }}
          locale={{
            emptyText: <Empty description="No users found" image={Empty.PRESENTED_IMAGE_SIMPLE} />,
          }}
        />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination
            current={page}
            pageSize={pageSize}
            total={filteredUsers.length}
            onChange={setPage}
            showTotal={(total) => `${total} users`}
            showSizeChanger={false}
          />
        </div>
      </Card>

      {/* Create User Modal */}
      <Modal
        title="Create New User"
        open={modalOpen}
        onOk={handleCreateUser}
        onCancel={() => { setModalOpen(false); form.resetFields(); }}
        okText="Create User"
        width={520}
        destroyOnHide
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: 'Please enter full name' }]}
          >
            <Input placeholder="John Smith" />
          </Form.Item>
          <Form.Item
            label="Email Address"
            name="email"
            rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
          >
            <Input prefix={<MailOutlined style={{ color: '#bfbfbf' }} />} placeholder="john@company.com" />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Tenant"
                name="tenantId"
                rules={[{ required: true, message: 'Please select a tenant' }]}
              >
                <Select
                  placeholder="Select tenant"
                  options={[
                    { value: 'system', label: 'Platform (System)' },
                    ...tenants.map((t) => ({ value: t.id, label: t.name })),
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Role"
                name="role"
                rules={[{ required: true, message: 'Please select a role' }]}
              >
                <Select
                  placeholder="Select role"
                  options={[
                    { value: 'Super Admin', label: 'Super Admin' },
                    { value: 'Tenant Admin', label: 'Tenant Admin' },
                    { value: 'User', label: 'User' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Flex>
  );
}

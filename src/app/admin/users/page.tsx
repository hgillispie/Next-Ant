"use client";

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  App, Avatar, Button, Card, Col, Dropdown, Empty, Flex, Form, Input, Modal,
  Pagination, Row, Select, Skeleton, Statistic, Table, Tag, Typography,
} from 'antd';
import type { TableColumnsType } from 'antd';
import {
  PlusOutlined, SearchOutlined, MoreOutlined, EyeOutlined, EditOutlined,
  DeleteOutlined, StopOutlined, TeamOutlined, CheckCircleOutlined,
  CloseCircleOutlined, MinusCircleOutlined, MailOutlined,
} from '@ant-design/icons';
import { useGetUsersQuery, useGetTenantsQuery, useAddUserMutation, useDeleteUserMutation } from '../../../store/api';
import type { User } from '../../../lib/types';

const { Title, Text } = Typography;

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  active: { color: 'success', icon: <CheckCircleOutlined /> },
  inactive: { color: 'default', icon: <MinusCircleOutlined /> },
  suspended: { color: 'error', icon: <CloseCircleOutlined /> },
};
const roleColors: Record<string, string> = { 'Super Admin': 'purple', 'Tenant Admin': 'blue', User: 'default' };
const appNameMap: Record<string, string> = { 'app-1': 'Analytics', 'app-2': 'CRM', 'app-3': 'Security', 'app-4': 'Data WH' };

export default function UsersPage() {
  const router = useRouter();
  const { data: users = [], isLoading } = useGetUsersQuery();
  const { data: tenants = [] } = useGetTenantsQuery();
  const [addUser] = useAddUserMutation();
  const [deleteUserMut] = useDeleteUserMutation();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tenantFilter, setTenantFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filtered = useMemo(() => users.filter((u) => {
    const ms = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === 'all' || u.status === statusFilter;
    const mt = tenantFilter === 'all' || u.tenantId === tenantFilter;
    return ms && mst && mt;
  }), [users, search, statusFilter, tenantFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const getTenantName = (id: string) => id === 'system' ? 'Platform' : tenants.find((t) => t.id === id)?.name || id;

  const handleDelete = (user: User) => {
    modal.confirm({ title: `Delete "${user.name}"?`, content: 'Permanently remove this user.', okText: 'Delete', okType: 'danger', onOk: async () => { await deleteUserMut(user.id); message.success(`${user.name} deleted`); } });
  };

  const handleCreate = () => {
    form.validateFields().then(async (values) => {
      await addUser(values);
      message.success(`${values.name} created`);
      setModalOpen(false); form.resetFields();
    });
  };

  const getActions = (u: User) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View Profile' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
      { key: 'suspend', icon: <StopOutlined />, label: 'Suspend' },
      { type: 'divider' as const },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'view') router.push(`/admin/users/${u.id}`);
      if (key === 'delete') handleDelete(u);
      if (key === 'suspend') message.info(`${u.name} suspended`);
    },
  });

  const columns: TableColumnsType<User> = [
    { title: 'User', key: 'user', render: (_, r) => (
      <Flex align="center" gap={10}>
        <Avatar style={{ background: 'linear-gradient(135deg, #1890ff, #722ed1)', fontWeight: 600, flexShrink: 0 }}>{r.name.split(' ').map((n) => n[0]).join('')}</Avatar>
        <div style={{ minWidth: 0 }}><Text strong style={{ display: 'block', cursor: 'pointer', color: '#1890ff', fontSize: 14 }} onClick={() => router.push(`/admin/users/${r.id}`)}>{r.name}</Text><Text style={{ fontSize: 12, color: '#8c8c8c' }}>{r.email}</Text></div>
      </Flex>
    )},
    { title: 'Tenant', key: 'tenant', width: 140, render: (_, r) => <Tag color="blue" style={{ fontSize: 12 }}>{getTenantName(r.tenantId)}</Tag> },
    { title: 'Role', dataIndex: 'role', key: 'role', width: 120, render: (role: string) => <Tag color={roleColors[role]}>{role}</Tag> },
    { title: 'Status', dataIndex: 'status', key: 'status', width: 110, render: (s: string) => <Tag color={statusConfig[s]?.color} icon={statusConfig[s]?.icon}>{s.charAt(0).toUpperCase() + s.slice(1)}</Tag> },
    { title: 'Last Active', dataIndex: 'lastActive', key: 'lastActive', responsive: ['md'], sorter: (a, b) => new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime(), render: (d: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text> },
    { title: 'Apps', key: 'apps', responsive: ['lg'], render: (_, r) => <Flex gap={4} wrap="wrap">{r.appAccess.slice(0, 2).map((a) => <Tag key={a.appId} style={{ fontSize: 11, margin: 0 }}>{appNameMap[a.appId]}</Tag>)}{r.appAccess.length > 2 && <Tag style={{ fontSize: 11, margin: 0 }}>+{r.appAccess.length - 2}</Tag>}</Flex> },
    { title: '', key: 'actions', width: 48, render: (_, r) => <Dropdown menu={getActions(r)} trigger={['click']}><Button type="text" icon={<MoreOutlined />} /></Dropdown> },
  ];

  const stats = [
    { title: 'Total Users', value: users.length, icon: <TeamOutlined style={{ fontSize: 20, color: '#1890ff' }} />, gradient: 'linear-gradient(135deg, #e6f7ff, #bae7ff)' },
    { title: 'Active', value: users.filter((u) => u.status === 'active').length, icon: <CheckCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />, gradient: 'linear-gradient(135deg, #f6ffed, #d9f7be)' },
    { title: 'Inactive', value: users.filter((u) => u.status === 'inactive').length, icon: <MinusCircleOutlined style={{ fontSize: 20, color: '#8c8c8c' }} />, gradient: 'linear-gradient(135deg, #f5f5f5, #e8e8e8)' },
    { title: 'Suspended', value: users.filter((u) => u.status === 'suspended').length, icon: <CloseCircleOutlined style={{ fontSize: 20, color: '#ff4d4f' }} />, gradient: 'linear-gradient(135deg, #fff1f0, #ffa39e)' },
  ];

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
          <div><Title level={3} style={{ margin: 0 }}>Users</Title><Text style={{ color: '#8c8c8c' }}>Manage platform users across all tenants</Text></div>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none', flexShrink: 0 }}>Add User</Button>
        </Flex>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={12} sm={6} key={s.title}>
            <Card className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`} variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}>
              {isLoading ? <Skeleton active paragraph={{ rows: 1 }} /> : (
                <Flex align="center" gap={10}>
                  <div className="stat-icon-wrap" style={{ width: 44, height: 44, background: s.gradient, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                  <Statistic title={<span style={{ fontSize: 12, color: '#8c8c8c' }}>{s.title}</span>} value={s.value} styles={{ content: { fontSize: 24, fontWeight: 700 } }} />
                </Flex>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-300">
        <Flex gap={12} wrap="wrap">
          <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search by name or email..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ width: 260 }} allowClear />
          <Select value={statusFilter} onChange={(v) => { setStatusFilter(v); setPage(1); }} style={{ width: 140 }} options={[{ value: 'all', label: 'All Statuses' }, { value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }, { value: 'suspended', label: 'Suspended' }]} />
          <Select value={tenantFilter} onChange={(v) => { setTenantFilter(v); setPage(1); }} style={{ width: 170 }} options={[{ value: 'all', label: 'All Tenants' }, { value: 'system', label: 'Platform' }, ...tenants.map((t) => ({ value: t.id, label: t.name }))]} />
        </Flex>
      </Card>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-400">
        <Table dataSource={paginated} columns={columns} rowKey="id" pagination={false} scroll={{ x: 700 }} loading={isLoading} locale={{ emptyText: <Empty description="No users found" image={Empty.PRESENTED_IMAGE_SIMPLE} /> }} />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination current={page} pageSize={pageSize} total={filtered.length} onChange={setPage} showTotal={(t) => `${t} users`} showSizeChanger={false} />
        </div>
      </Card>

      <Modal title="Create New User" open={modalOpen} onOk={handleCreate} onCancel={() => { setModalOpen(false); form.resetFields(); }} okText="Create User" width={520} destroyOnHide>
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Full Name" name="name" rules={[{ required: true }]}><Input placeholder="John Smith" /></Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}><Input prefix={<MailOutlined style={{ color: '#bfbfbf' }} />} placeholder="john@company.com" /></Form.Item>
          <Row gutter={16}>
            <Col span={12}><Form.Item label="Tenant" name="tenantId" rules={[{ required: true }]}><Select placeholder="Select" options={[{ value: 'system', label: 'Platform' }, ...tenants.map((t) => ({ value: t.id, label: t.name }))]} /></Form.Item></Col>
            <Col span={12}><Form.Item label="Role" name="role" rules={[{ required: true }]}><Select placeholder="Select" options={[{ value: 'Super Admin', label: 'Super Admin' }, { value: 'Tenant Admin', label: 'Tenant Admin' }, { value: 'User', label: 'User' }]} /></Form.Item></Col>
          </Row>
        </Form>
      </Modal>
    </Flex>
  );
}

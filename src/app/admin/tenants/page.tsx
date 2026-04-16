"use client";

import React, { useState, useMemo } from 'react';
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
  Skeleton,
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
import {
  useGetTenantsQuery,
  useAddTenantMutation,
  useDeleteTenantMutation,
  useGetApplicationsQuery,
} from '../../../store/api';
import type { Tenant } from '../../../lib/types';

const { Title, Text } = Typography;

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  active: { color: 'success', icon: <CheckCircleOutlined /> },
  trial: { color: 'warning', icon: <ClockCircleOutlined /> },
  suspended: { color: 'error', icon: <StopOutlined /> },
};

const planColors: Record<string, string> = { starter: 'default', professional: 'blue', enterprise: 'purple' };

const appNameMap: Record<string, string> = {
  'app-1': 'Analytics Hub', 'app-2': 'CRM Suite', 'app-3': 'Security Ops', 'app-4': 'Data Warehouse',
};

export default function TenantsPage() {
  const router = useRouter();
  const { data: tenants = [], isLoading } = useGetTenantsQuery();
  const { data: applications = [] } = useGetApplicationsQuery();
  const [addTenant] = useAddTenantMutation();
  const [deleteTenantMut] = useDeleteTenantMutation();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filtered = useMemo(() => tenants.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.domain.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchSearch && matchStatus;
  }), [tenants, search, statusFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleDelete = (tenant: Tenant) => {
    modal.confirm({
      title: `Delete "${tenant.name}"?`,
      content: 'This will permanently remove the tenant and all associated data.',
      okText: 'Delete', okType: 'danger',
      onOk: async () => { await deleteTenantMut(tenant.id); message.success(`${tenant.name} deleted`); },
    });
  };

  const handleCreate = () => {
    form.validateFields().then(async (values) => {
      await addTenant({ ...values, status: 'trial' });
      message.success(`${values.name} created`);
      setModalOpen(false);
      form.resetFields();
    });
  };

  const getRowActions = (tenant: Tenant) => ({
    items: [
      { key: 'view', icon: <EyeOutlined />, label: 'View Details' },
      { key: 'edit', icon: <EditOutlined />, label: 'Edit' },
      { type: 'divider' as const },
      { key: 'delete', icon: <DeleteOutlined />, label: 'Delete', danger: true },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === 'view') router.push(`/admin/tenants/${tenant.id}`);
      if (key === 'delete') handleDelete(tenant);
    },
  });

  const columns: TableColumnsType<Tenant> = [
    {
      title: 'Tenant', key: 'name',
      render: (_, r) => (
        <Flex align="center" gap={10}>
          <Avatar style={{ background: 'linear-gradient(135deg, #1890ff, #722ed1)', fontWeight: 600, flexShrink: 0 }}>{r.name.charAt(0)}</Avatar>
          <div style={{ minWidth: 0 }}>
            <Text strong style={{ display: 'block', cursor: 'pointer', color: '#1890ff' }} onClick={() => router.push(`/admin/tenants/${r.id}`)}>{r.name}</Text>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{r.domain}</Text>
          </div>
        </Flex>
      ),
    },
    {
      title: 'Status', dataIndex: 'status', key: 'status', width: 120,
      render: (s: string) => <Tag color={statusConfig[s]?.color} icon={statusConfig[s]?.icon}>{s.charAt(0).toUpperCase() + s.slice(1)}</Tag>,
    },
    { title: 'Plan', dataIndex: 'plan', key: 'plan', width: 120, render: (p: string) => <Tag color={planColors[p]}>{p.charAt(0).toUpperCase() + p.slice(1)}</Tag> },
    { title: 'Users', dataIndex: 'users', key: 'users', width: 90, sorter: (a, b) => a.users - b.users },
    {
      title: 'Apps', dataIndex: 'applications', key: 'apps', responsive: ['md'],
      render: (apps: string[]) => <Flex gap={4} wrap="wrap">{apps.slice(0, 2).map((id) => <Tag key={id} style={{ fontSize: 11, margin: 0 }}>{appNameMap[id] || id}</Tag>)}{apps.length > 2 && <Tag style={{ fontSize: 11, margin: 0 }}>+{apps.length - 2}</Tag>}</Flex>,
    },
    {
      title: 'Created', dataIndex: 'createdAt', key: 'createdAt', responsive: ['lg'],
      render: (d: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text>,
    },
    { title: '', key: 'actions', width: 48, render: (_, r) => <Dropdown menu={getRowActions(r)} trigger={['click']}><Button type="text" icon={<MoreOutlined />} /></Dropdown> },
  ];

  const stats = [
    { title: 'Total Tenants', value: tenants.length, icon: <ShopOutlined style={{ fontSize: 20, color: '#1890ff' }} />, gradient: 'linear-gradient(135deg, #e6f7ff, #bae7ff)' },
    { title: 'Active', value: tenants.filter((t) => t.status === 'active').length, icon: <CheckCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />, gradient: 'linear-gradient(135deg, #f6ffed, #d9f7be)' },
    { title: 'Trial', value: tenants.filter((t) => t.status === 'trial').length, icon: <ClockCircleOutlined style={{ fontSize: 20, color: '#faad14' }} />, gradient: 'linear-gradient(135deg, #fffbe6, #fff1b8)' },
  ];

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
          <div><Title level={3} style={{ margin: 0 }}>Tenants</Title><Text style={{ color: '#8c8c8c' }}>Manage all tenant organizations</Text></div>
          <Flex gap={8} style={{ flexShrink: 0 }}>
            <Button icon={<DownloadOutlined />}>Export</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none' }}>Add Tenant</Button>
          </Flex>
        </Flex>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={24} sm={8} key={s.title}>
            <Card className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`} variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}>
              {isLoading ? <Skeleton active paragraph={{ rows: 1 }} /> : (
                <Flex align="center" gap={14}>
                  <div className="stat-icon-wrap" style={{ width: 48, height: 48, background: s.gradient, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                  <Statistic title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{s.title}</span>} value={s.value} styles={{ content: { fontSize: 28, fontWeight: 700 } }} />
                </Flex>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-300">
        <Flex gap={12} wrap="wrap">
          <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search tenants..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ width: 280 }} allowClear />
          <Select value={statusFilter} onChange={(v) => { setStatusFilter(v); setPage(1); }} style={{ width: 150 }} options={[{ value: 'all', label: 'All Statuses' }, { value: 'active', label: 'Active' }, { value: 'trial', label: 'Trial' }, { value: 'suspended', label: 'Suspended' }]} />
        </Flex>
      </Card>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-400">
        <Table dataSource={paginated} columns={columns} rowKey="id" pagination={false} scroll={{ x: 600 }} loading={isLoading} locale={{ emptyText: <Empty description="No tenants found" image={Empty.PRESENTED_IMAGE_SIMPLE} /> }} />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination current={page} pageSize={pageSize} total={filtered.length} onChange={setPage} showTotal={(t) => `${t} tenants`} showSizeChanger={false} />
        </div>
      </Card>

      <Modal title="Create New Tenant" open={modalOpen} onOk={handleCreate} onCancel={() => { setModalOpen(false); form.resetFields(); }} okText="Create Tenant" width={600} destroyOnHide>
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={12}><Form.Item label="Organization Name" name="name" rules={[{ required: true, message: 'Required' }]}><Input placeholder="Acme Corporation" /></Form.Item></Col>
            <Col span={12}><Form.Item label="Domain" name="domain" rules={[{ required: true, message: 'Required' }]}><Input placeholder="acme.corp" /></Form.Item></Col>
          </Row>
          <Form.Item label="Contact Email" name="contactEmail" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}><Input placeholder="admin@company.com" /></Form.Item>
          <Form.Item label="Plan" name="plan" rules={[{ required: true }]}><Select placeholder="Select plan" options={[{ value: 'starter', label: 'Starter' }, { value: 'professional', label: 'Professional' }, { value: 'enterprise', label: 'Enterprise' }]} /></Form.Item>
          <Form.Item label="Application Access" name="applications">
            <Checkbox.Group>
              <Row gutter={[12, 12]}>
                {applications.map((app) => (
                  <Col span={12} key={app.id}>
                    <Card size="small" style={{ cursor: 'pointer', border: '1px solid #f0f0f0' }} styles={{ body: { padding: '10px 14px' } }}>
                      <Checkbox value={app.id}><Flex align="center" gap={8}><div style={{ width: 24, height: 24, background: app.color, borderRadius: 6, flexShrink: 0 }} /><Text style={{ fontSize: 13 }}>{app.name}</Text></Flex></Checkbox>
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

"use client";

import React, { useState, useMemo } from 'react';
import {
  App, Badge, Button, Card, Checkbox, Col, Collapse, Flex, Form, Input, Modal,
  Row, Select, Statistic, Tag, Typography,
} from 'antd';
import { PlusOutlined, SearchOutlined, SafetyOutlined, EditOutlined, CopyOutlined, DeleteOutlined } from '@ant-design/icons';
import { useGetRolesQuery, useGetPermissionsQuery, useGetTenantsQuery, useAddRoleMutation, useDeleteRoleMutation } from '../../../store/api';
import type { Role } from '../../../lib/types';

const { Title, Text, Paragraph } = Typography;

export default function RolesPage() {
  const { data: roles = [], isLoading } = useGetRolesQuery();
  const { data: permissions = [] } = useGetPermissionsQuery();
  const { data: tenants = [] } = useGetTenantsQuery();
  const [addRole] = useAddRoleMutation();
  const [deleteRoleMut] = useDeleteRoleMutation();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filtered = useMemo(() => roles.filter((r) => {
    return r.name.toLowerCase().includes(search.toLowerCase()) && (scopeFilter === 'all' || r.scope === scopeFilter);
  }), [roles, search, scopeFilter]);

  const handleDelete = (role: Role) => {
    modal.confirm({ title: `Delete "${role.name}"?`, okText: 'Delete', okType: 'danger', onOk: async () => { await deleteRoleMut(role.id); message.success(`Deleted`); } });
  };
  const handleDuplicate = async (role: Role) => { await addRole({ ...role, name: `${role.name} (Copy)` }); message.success('Duplicated'); };

  const handleCreate = () => {
    form.validateFields().then(async (v) => {
      await addRole(v);
      message.success(`Role "${v.name}" created`);
      setModalOpen(false); form.resetFields();
    });
  };

  const permCategories = [...new Set(permissions.map((p) => p.category))];
  const collapseItems = permCategories.map((cat) => {
    const perms = permissions.filter((p) => p.category === cat);
    return {
      key: cat, label: <Flex justify="space-between"><Text strong>{cat}</Text><Tag color="blue">{perms.length}</Tag></Flex>,
      children: <Form.Item name="permissions" noStyle><Checkbox.Group style={{ width: '100%' }}><Row gutter={[8, 8]}>{perms.map((p) => <Col span={24} key={p.id}><Checkbox value={p.id}><Flex vertical><Text style={{ fontSize: 13 }}>{p.name}</Text><Text style={{ fontSize: 11, color: '#8c8c8c' }}>{p.description}</Text></Flex></Checkbox></Col>)}</Row></Checkbox.Group></Form.Item>,
    };
  });

  const stats = [
    { title: 'Total Roles', value: roles.length },
    { title: 'System Roles', value: roles.filter((r) => r.scope === 'system').length },
    { title: 'Tenant Roles', value: roles.filter((r) => r.scope === 'tenant').length },
  ];

  const scopeGradients: Record<string, string> = { system: 'linear-gradient(135deg, #722ed1, #b37feb)', tenant: 'linear-gradient(135deg, #1890ff, #69c0ff)' };

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
          <div><Title level={3} style={{ margin: 0 }}>Roles</Title><Text style={{ color: '#8c8c8c' }}>Define and manage access roles</Text></div>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none', flexShrink: 0 }}>Create Role</Button>
        </Flex>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={24} sm={8} key={s.title}>
            <Card className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`} variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, textAlign: 'center' }}>
              <Statistic title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{s.title}</span>} value={s.value} styles={{ content: { fontSize: 36, fontWeight: 700 } }} />
            </Card>
          </Col>
        ))}
      </Row>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-300">
        <Flex gap={12} wrap="wrap">
          <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search roles..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260 }} allowClear />
          <Select value={scopeFilter} onChange={setScopeFilter} style={{ width: 160 }} options={[{ value: 'all', label: 'All Scopes' }, { value: 'system', label: 'System' }, { value: 'tenant', label: 'Tenant-Specific' }]} />
        </Flex>
      </Card>

      <Row gutter={[20, 20]}>
        {filtered.map((role, i) => {
          const tenant = role.tenantId ? tenants.find((t) => t.id === role.tenantId) : null;
          return (
            <Col xs={24} sm={12} lg={8} key={role.id}>
              <Card className={`role-card animate-fade-in-up delay-${Math.min((i + 1) * 100, 500)}`} variant="borderless" style={{ height: '100%', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, borderTop: `3px solid ${role.scope === 'system' ? '#722ed1' : '#1890ff'}` }} styles={{ body: { padding: 24 } }}>
                <div style={{ width: 48, height: 48, background: scopeGradients[role.scope], borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <SafetyOutlined style={{ fontSize: 22, color: '#fff' }} />
                </div>
                <Text strong style={{ fontSize: 16, display: 'block', marginBottom: 6 }}>{role.name}</Text>
                <Paragraph style={{ color: '#595959', fontSize: 13, marginBottom: 16 }} ellipsis={{ rows: 2 }}>{role.description}</Paragraph>
                <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
                  <Tag color={role.scope === 'system' ? 'purple' : 'blue'}>{role.scope === 'system' ? 'System' : tenant?.name || 'Tenant'}</Tag>
                  <Badge count={role.permissions.length} overflowCount={99} style={{ background: 'linear-gradient(135deg, #722ed1, #b37feb)' }} />
                </Flex>
                <Flex gap={4}>
                  <Button size="small" icon={<EditOutlined />} style={{ flex: 1 }} onClick={() => message.info('Edit coming soon')}>Edit</Button>
                  <Button size="small" icon={<CopyOutlined />} onClick={() => handleDuplicate(role)} title="Duplicate" />
                  <Button size="small" icon={<DeleteOutlined />} danger onClick={() => handleDelete(role)} title="Delete" disabled={role.id === 'role-1'} />
                </Flex>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Modal title="Create New Role" open={modalOpen} onOk={handleCreate} onCancel={() => { setModalOpen(false); form.resetFields(); }} okText="Create Role" width={700} destroyOnHide styles={{ body: { maxHeight: '70vh', overflowY: 'auto' } }}>
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={14}><Form.Item label="Role Name" name="name" rules={[{ required: true }]}><Input placeholder="e.g. Data Analyst" /></Form.Item></Col>
            <Col span={10}><Form.Item label="Scope" name="scope" rules={[{ required: true }]}><Select placeholder="Select" options={[{ value: 'system', label: 'System' }, { value: 'tenant', label: 'Tenant' }]} /></Form.Item></Col>
          </Row>
          <Form.Item label="Description" name="description" rules={[{ required: true }]}><Input.TextArea rows={2} placeholder="Describe role..." /></Form.Item>
          <Form.Item noStyle shouldUpdate={(p, c) => p.scope !== c.scope}>
            {({ getFieldValue }) => getFieldValue('scope') === 'tenant' ? <Form.Item label="Tenant" name="tenantId" rules={[{ required: true }]}><Select options={tenants.map((t) => ({ value: t.id, label: t.name }))} /></Form.Item> : null}
          </Form.Item>
          <Form.Item label="Permissions"><Collapse items={collapseItems} ghost /></Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
}

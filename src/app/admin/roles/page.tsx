"use client";

import React, { useState } from 'react';
import {
  App,
  Badge,
  Button,
  Card,
  Checkbox,
  Col,
  Collapse,
  Flex,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Statistic,
  Tag,
  Typography,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  SafetyOutlined,
  EditOutlined,
  CopyOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';
import type { Role } from '../../../lib/types';

const { Title, Text, Paragraph } = Typography;

const scopeColors: Record<string, string> = {
  system: 'purple',
  tenant: 'blue',
};

export default function RolesPage() {
  const { roles, permissions, tenants, addRole, deleteRole } = useAppContext();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filteredRoles = roles.filter((r) => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchScope = scopeFilter === 'all' || r.scope === scopeFilter;
    return matchSearch && matchScope;
  });

  const handleDelete = (role: Role) => {
    modal.confirm({
      title: `Delete "${role.name}"?`,
      content: 'This role will be removed from all users who have it assigned.',
      okText: 'Delete',
      okType: 'danger',
      onOk: () => {
        deleteRole(role.id);
        message.success(`${role.name} has been deleted`);
      },
    });
  };

  const handleDuplicate = (role: Role) => {
    const newRole: Role = {
      ...role,
      id: `role-${Date.now()}`,
      name: `${role.name} (Copy)`,
    };
    addRole(newRole);
    message.success(`${role.name} duplicated`);
  };

  const handleCreateRole = () => {
    form.validateFields().then((values) => {
      const newRole: Role = {
        id: `role-${Date.now()}`,
        name: values.name,
        description: values.description,
        permissions: values.permissions || [],
        scope: values.scope,
        tenantId: values.scope === 'tenant' ? values.tenantId : undefined,
      };
      addRole(newRole);
      message.success(`Role "${values.name}" created`);
      setModalOpen(false);
      form.resetFields();
    });
  };

  // Group permissions by category for modal
  const permissionCategories = [...new Set(permissions.map((p) => p.category))];
  const collapseItems = permissionCategories.map((category) => {
    const categoryPerms = permissions.filter((p) => p.category === category);
    return {
      key: category,
      label: (
        <Flex align="center" justify="space-between">
          <Text strong>{category}</Text>
          <Tag color="blue">{categoryPerms.length} permissions</Tag>
        </Flex>
      ),
      children: (
        <Form.Item name="permissions" noStyle>
          <Checkbox.Group style={{ width: '100%' }}>
            <Row gutter={[8, 8]}>
              {categoryPerms.map((perm) => (
                <Col span={24} key={perm.id}>
                  <Checkbox value={perm.id}>
                    <Flex vertical>
                      <Text style={{ fontSize: 13 }}>{perm.name}</Text>
                      <Text style={{ fontSize: 11, color: '#8c8c8c' }}>{perm.description}</Text>
                    </Flex>
                  </Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>
      ),
    };
  });

  const summaryStats = [
    { title: 'Total Roles', value: roles.length },
    { title: 'System Roles', value: roles.filter((r) => r.scope === 'system').length },
    { title: 'Tenant Roles', value: roles.filter((r) => r.scope === 'tenant').length },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>Roles</Title>
          <Text style={{ color: '#8c8c8c' }}>Define and manage access roles across the platform</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)} style={{ flexShrink: 0 }}>
          Create Role
        </Button>
      </Flex>

      {/* Stats */}
      <Row gutter={[24, 24]}>
        {summaryStats.map((stat) => (
          <Col xs={24} sm={8} key={stat.title}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textAlign: 'center' }}>
              <Statistic
                title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{stat.title}</span>}
                value={stat.value}
                styles={{ content: { fontSize: 36, fontWeight: 700, color: '#262626' } }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Filters */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex gap={12} wrap="wrap">
          <Input
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Search roles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 260 }}
            allowClear
          />
          <Select
            value={scopeFilter}
            onChange={setScopeFilter}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: 'All Scopes' },
              { value: 'system', label: 'System Roles' },
              { value: 'tenant', label: 'Tenant-Specific' },
            ]}
          />
        </Flex>
      </Card>

      {/* Roles grid */}
      <Row gutter={[24, 24]}>
        {filteredRoles.map((role) => {
          const tenant = role.tenantId
            ? tenants.find((t) => t.id === role.tenantId)
            : null;

          return (
            <Col xs={24} sm={12} lg={8} key={role.id}>
              <Card
                className="role-card"
                variant="borderless"
                style={{ height: '100%', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                styles={{ body: { padding: 24 } }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, #722ed1, #1890ff)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <SafetyOutlined style={{ fontSize: 22, color: '#fff' }} />
                </div>

                {/* Name */}
                <Flex align="center" gap={8} style={{ marginBottom: 6 }}>
                  <Text strong style={{ fontSize: 16 }}>{role.name}</Text>
                </Flex>

                {/* Description */}
                <Paragraph
                  style={{ color: '#595959', fontSize: 13, marginBottom: 16 }}
                  ellipsis={{ rows: 2 }}
                >
                  {role.description}
                </Paragraph>

                {/* Scope + permissions */}
                <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
                  <Tag color={scopeColors[role.scope]}>
                    {role.scope === 'system' ? 'System' : tenant?.name || 'Tenant'}
                  </Tag>
                  <Badge
                    count={role.permissions.length}
                    overflowCount={99}
                    style={{ background: '#722ed1' }}
                  />
                </Flex>

                {/* Actions */}
                <Flex gap={4}>
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    style={{ flex: 1 }}
                    onClick={() => message.info('Edit role coming soon')}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => handleDuplicate(role)}
                    title="Duplicate"
                  />
                  <Button
                    size="small"
                    icon={<DeleteOutlined />}
                    danger
                    onClick={() => handleDelete(role)}
                    title="Delete"
                    disabled={role.scope === 'system' && role.id === 'role-1'}
                  />
                </Flex>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Create Role Modal */}
      <Modal
        title="Create New Role"
        open={modalOpen}
        onOk={handleCreateRole}
        onCancel={() => { setModalOpen(false); form.resetFields(); }}
        okText="Create Role"
        width={700}
        destroyOnHide
        styles={{ body: { maxHeight: '70vh', overflowY: 'auto' } }}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={14}>
              <Form.Item
                label="Role Name"
                name="name"
                rules={[{ required: true, message: 'Please enter role name' }]}
              >
                <Input placeholder="e.g. Data Analyst" />
              </Form.Item>
            </Col>
            <Col span={10}>
              <Form.Item
                label="Scope"
                name="scope"
                rules={[{ required: true, message: 'Please select scope' }]}
              >
                <Select
                  placeholder="Select scope"
                  options={[
                    { value: 'system', label: 'System (Global)' },
                    { value: 'tenant', label: 'Tenant-Specific' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please describe this role' }]}
          >
            <Input.TextArea rows={2} placeholder="Describe what this role can do..." />
          </Form.Item>

          <Form.Item noStyle shouldUpdate={(prev, curr) => prev.scope !== curr.scope}>
            {({ getFieldValue }) =>
              getFieldValue('scope') === 'tenant' ? (
                <Form.Item label="Tenant" name="tenantId" rules={[{ required: true, message: 'Please select a tenant' }]}>
                  <Select
                    placeholder="Select tenant"
                    options={tenants.map((t) => ({ value: t.id, label: t.name }))}
                  />
                </Form.Item>
              ) : null
            }
          </Form.Item>

          <Form.Item label="Permissions">
            <Collapse items={collapseItems} ghost />
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
}

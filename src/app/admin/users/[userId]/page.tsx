"use client";

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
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
  Row,
  Switch,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import {
  ArrowLeftOutlined,
  MailOutlined,
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  MoreOutlined,
  EditOutlined,
  StopOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../../lib/AppContext';

const { Title, Text, Paragraph } = Typography;

const statusColors: Record<string, string> = {
  active: 'success',
  inactive: 'default',
  suspended: 'error',
};

const appColors: Record<string, string> = {
  'app-1': '#1890ff',
  'app-2': '#52c41a',
  'app-3': '#722ed1',
  'app-4': '#fa8c16',
};

const appNames: Record<string, string> = {
  'app-1': 'Analytics Hub',
  'app-2': 'CRM Suite',
  'app-3': 'Security Ops',
  'app-4': 'Data Warehouse',
};

export default function UserDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { users, tenants, applications, roles, permissions, updateUser, deleteUser } = useAppContext();
  const { message, modal } = App.useApp();
  const userId = params.userId as string;

  const user = users.find((u) => u.id === userId);
  const [userAppAccess, setUserAppAccess] = useState(user?.appAccess || []);

  if (!user) {
    return (
      <Flex vertical align="center" justify="center" style={{ padding: 80 }}>
        <Empty description="User not found" />
        <Button style={{ marginTop: 16 }} onClick={() => router.push('/admin/users')}>
          Back to Users
        </Button>
      </Flex>
    );
  }

  const tenantName =
    user.tenantId === 'system'
      ? 'Platform (System)'
      : tenants.find((t) => t.id === user.tenantId)?.name || user.tenantId;

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  const handleToggleAppAccess = (appId: string, enabled: boolean) => {
    let newAccess = [...userAppAccess];
    if (enabled) {
      newAccess.push({ appId, roles: [], status: 'active' });
    } else {
      newAccess = newAccess.filter((a) => a.appId !== appId);
    }
    setUserAppAccess(newAccess);
    message.success(`${appNames[appId]} access ${enabled ? 'granted' : 'revoked'}`);
  };

  const handleDelete = () => {
    modal.confirm({
      title: `Delete ${user.name}?`,
      content: 'This action cannot be undone.',
      okType: 'danger',
      okText: 'Delete',
      onOk: () => {
        deleteUser(user.id);
        message.success('User deleted');
        router.push('/admin/users');
      },
    });
  };

  const moreMenuItems = [
    { key: 'suspend', icon: <StopOutlined />, label: 'Suspend Access' },
    { type: 'divider' as const },
    { key: 'delete', icon: <DeleteOutlined />, label: 'Delete User', danger: true },
  ];

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const lastActive = new Date(user.lastActive).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const quickStats = [
    { label: 'Member Since', value: memberSince, icon: <CalendarOutlined style={{ color: '#1890ff' }} />, bg: '#e6f4ff' },
    { label: 'Last Active', value: lastActive, icon: <ClockCircleOutlined style={{ color: '#52c41a' }} />, bg: '#f6ffed' },
    { label: 'Total Roles', value: `${user.appAccess.length} assignments`, icon: <SafetyOutlined style={{ color: '#722ed1' }} />, bg: '#f9f0ff' },
    { label: 'App Access', value: `${userAppAccess.length} apps`, icon: <AppstoreOutlined style={{ color: '#fa8c16' }} />, bg: '#fff7e6' },
  ];

  const tabItems = [
    {
      key: 'app-access',
      label: 'Application Access',
      children: (
        <Flex vertical gap={16}>
          {applications.map((app) => {
            const access = userAppAccess.find((a) => a.appId === app.id);
            const hasAccess = Boolean(access);
            const appRoles = roles.filter((r) => r.scope === 'system').slice(0, 4);

            return (
              <Card
                key={app.id}
                size="small"
                style={{ border: hasAccess ? `1px solid ${app.color}` : '1px solid #f0f0f0' }}
                styles={{ body: { padding: 16 } }}
              >
                <Flex justify="space-between" align="flex-start">
                  <Flex align="center" gap={12}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        background: app.color,
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <AppstoreOutlined style={{ color: '#fff', fontSize: 18 }} />
                    </div>
                    <div>
                      <Text strong style={{ display: 'block' }}>{app.name}</Text>
                      <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{app.description.substring(0, 50)}...</Text>
                    </div>
                  </Flex>
                  <Switch
                    checked={hasAccess}
                    onChange={(checked) => handleToggleAppAccess(app.id, checked)}
                  />
                </Flex>
                {hasAccess && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f0f0f0' }}>
                    <Text style={{ fontSize: 12, color: '#8c8c8c', display: 'block', marginBottom: 8 }}>
                      Assigned Roles:
                    </Text>
                    <Checkbox.Group
                      value={access?.roles || []}
                      onChange={(vals) => {
                        setUserAppAccess((prev) =>
                          prev.map((a) => (a.appId === app.id ? { ...a, roles: vals as string[] } : a))
                        );
                      }}
                    >
                      <Row gutter={[8, 8]}>
                        {appRoles.map((role) => (
                          <Col key={role.id} span={12}>
                            <Checkbox value={role.name}>
                              <Text style={{ fontSize: 13 }}>{role.name}</Text>
                            </Checkbox>
                          </Col>
                        ))}
                      </Row>
                    </Checkbox.Group>
                  </div>
                )}
              </Card>
            );
          })}
        </Flex>
      ),
    },
    {
      key: 'permissions',
      label: 'Effective Permissions',
      children: (() => {
        const accessedAppIds = userAppAccess.map((a) => a.appId);
        const effectivePerms = permissions.filter((p) =>
          ['Dashboard', 'User Management', 'Application Management'].includes(p.category)
        );

        if (effectivePerms.length === 0) {
          return <Empty description="No permissions granted" />;
        }

        const grouped: Record<string, typeof effectivePerms> = {};
        effectivePerms.forEach((p) => {
          if (!grouped[p.category]) grouped[p.category] = [];
          grouped[p.category].push(p);
        });

        return (
          <Flex vertical gap={24}>
            {Object.entries(grouped).map(([category, perms]) => (
              <div key={category}>
                <Text strong style={{ display: 'block', marginBottom: 12, color: '#595959', fontSize: 13 }}>
                  {category}
                </Text>
                <Row gutter={[12, 12]}>
                  {perms.map((perm) => (
                    <Col xs={24} sm={12} key={perm.id}>
                      <Card
                        size="small"
                        style={{ background: '#f6ffed', border: '1px solid #b7eb8f' }}
                        styles={{ body: { padding: '10px 14px' } }}
                      >
                        <Text strong style={{ fontSize: 13, color: '#389e0d', display: 'block' }}>
                          {perm.name}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#52c41a' }}>{perm.description}</Text>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            ))}
          </Flex>
        );
      })(),
    },
    {
      key: 'activity',
      label: 'Activity Log',
      children: (
        <Flex vertical align="center" justify="center" style={{ padding: 48 }}>
          <ClockCircleOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 12 }} />
          <Text style={{ color: '#8c8c8c' }}>Activity log coming soon</Text>
        </Flex>
      ),
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Back */}
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => router.push('/admin/users')}
        style={{ padding: 0, color: '#595959', alignSelf: 'flex-start' }}
      >
        Back to Users
      </Button>

      {/* Profile card */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex align="flex-start" gap={24} wrap="wrap">
          {/* Avatar */}
          <div
            style={{
              width: 80,
              height: 80,
              background: 'linear-gradient(135deg, #1890ff, #722ed1)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Text style={{ color: '#fff', fontSize: 28, fontWeight: 700 }}>{initials}</Text>
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 200 }}>
            <Flex align="center" gap={12} style={{ marginBottom: 8 }}>
              <Title level={2} style={{ margin: 0 }}>{user.name}</Title>
              <Tag color={statusColors[user.status]}>
                {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
              </Tag>
            </Flex>
            <Flex align="center" gap={6} style={{ marginBottom: 4 }}>
              <MailOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />
              <Text style={{ color: '#595959' }}>{user.email}</Text>
            </Flex>
            <Flex align="center" gap={6} style={{ marginBottom: 4 }}>
              <TeamOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />
              <Text style={{ color: '#595959' }}>{tenantName}</Text>
            </Flex>
            <Flex align="center" gap={6}>
              <SafetyOutlined style={{ color: '#8c8c8c', fontSize: 14 }} />
              <Tag color="blue">{user.role}</Tag>
            </Flex>
          </div>

          {/* Actions */}
          <Flex gap={8}>
            <Button icon={<EditOutlined />}>Edit</Button>
            <Dropdown
              menu={{
                items: moreMenuItems,
                onClick: ({ key }) => { if (key === 'delete') handleDelete(); },
              }}
              placement="bottomRight"
            >
              <Button icon={<MoreOutlined />}>More</Button>
            </Dropdown>
            <Button type="primary">Save Changes</Button>
          </Flex>
        </Flex>
      </Card>

      {/* Quick stats */}
      <Row gutter={[16, 16]}>
        {quickStats.map((stat) => (
          <Col xs={12} sm={6} key={stat.label}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Flex align="center" gap={12}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: stat.bg,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {stat.icon}
                </div>
                <div>
                  <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{stat.label}</Text>
                  <Text strong style={{ display: 'block', fontSize: 14 }}>{stat.value}</Text>
                </div>
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Tabs */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Tabs items={tabItems} defaultActiveKey="app-access" />
      </Card>
    </Flex>
  );
}

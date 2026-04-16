"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  Col,
  Flex,
  Row,
  Statistic,
  Tag,
  Typography,
  Avatar,
  Select,
} from 'antd';
import {
  ShopOutlined,
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  PlusOutlined,
  RiseOutlined,
  ArrowUpOutlined,
} from '@ant-design/icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useAppContext } from '../../lib/AppContext';
import { userGrowthData, tenantDistributionData } from '../../lib/mockData';

const { Title, Text, Paragraph } = Typography;

const actionTypeColors: Record<string, string> = {
  'user.created': 'green',
  'role.granted': 'blue',
  'app.access.modified': 'orange',
  'tenant.created': 'purple',
  'user.suspended': 'red',
  'permission.revoked': 'red',
};

function getActionLabel(action: string) {
  return action.replace(/\./g, ' → ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatRelativeTime(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (h < 1) return 'Just now';
  if (h < 24) return `${h}h ago`;
  return `${d}d ago`;
}

export default function DashboardPage() {
  const router = useRouter();
  const { tenants, users, roles, applications, auditLogs } = useAppContext();

  const activeTenants = tenants.filter((t) => t.status === 'active').length;
  const activeUsers = users.filter((u) => u.status === 'active').length;
  const recentTenants = tenants.slice(0, 4);
  const recentActivity = auditLogs.slice(0, 6);

  const statCards = [
    {
      title: 'Total Tenants',
      value: tenants.length,
      icon: <ShopOutlined style={{ fontSize: 22, color: '#1890ff' }} />,
      bg: '#e6f4ff',
      change: '+2 this month',
      color: '#1890ff',
    },
    {
      title: 'Active Users',
      value: activeUsers,
      icon: <TeamOutlined style={{ fontSize: 22, color: '#52c41a' }} />,
      bg: '#f6ffed',
      change: '+18 this month',
      color: '#52c41a',
    },
    {
      title: 'Total Roles',
      value: roles.length,
      icon: <SafetyOutlined style={{ fontSize: 22, color: '#722ed1' }} />,
      bg: '#f9f0ff',
      change: `${roles.filter((r) => r.scope === 'system').length} system`,
      color: '#722ed1',
    },
    {
      title: 'Applications',
      value: applications.length,
      icon: <AppstoreOutlined style={{ fontSize: 22, color: '#fa8c16' }} />,
      bg: '#fff7e6',
      change: 'All active',
      color: '#fa8c16',
    },
  ];

  const tenantStatusColor: Record<string, string> = {
    active: 'success',
    trial: 'warning',
    suspended: 'error',
  };

  return (
    <Flex vertical gap={24}>
      {/* Page header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0, color: '#262626' }}>
            Dashboard
          </Title>
          <Text style={{ color: '#8c8c8c', display: 'block', whiteSpace: 'normal' }}>
            Welcome back, Alex. Here&apos;s what&apos;s happening on your platform.
          </Text>
        </div>
        <Flex gap={8} style={{ flexShrink: 0 }}>
          <Button icon={<PlusOutlined />} onClick={() => router.push('/admin/tenants')}>
            Add Tenant
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => router.push('/admin/users')}>
            Add User
          </Button>
        </Flex>
      </Flex>

      {/* Stat cards */}
      <Row gutter={[24, 24]}>
        {statCards.map((card) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <Card className="stat-card" variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Flex align="flex-start" justify="space-between" gap={8}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Text style={{ color: '#8c8c8c', fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{card.title}</Text>
                  <Statistic
                    value={card.value}
                    styles={{ content: { fontSize: 28, fontWeight: 700, color: '#262626' } }}
                  />
                  <Flex align="center" gap={4} style={{ marginTop: 4 }}>
                    <ArrowUpOutlined style={{ color: card.color, fontSize: 12, flexShrink: 0 }} />
                    <Text style={{ color: card.color, fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{card.change}</Text>
                  </Flex>
                </div>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    background: card.bg,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {card.icon}
                </div>
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts row */}
      <Row gutter={[24, 24]}>
        {/* User growth chart */}
        <Col xs={24} lg={14}>
          <Card
            title={
              <Flex align="center" gap={8}>
                <RiseOutlined style={{ color: '#1890ff' }} />
                <span>User Growth</span>
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={userGrowthData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#8c8c8c' }} />
                <YAxis tick={{ fontSize: 12, fill: '#8c8c8c' }} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #f0f0f0', fontSize: 13 }}
                />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#1890ff"
                  strokeWidth={2.5}
                  dot={{ fill: '#1890ff', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Users"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Tenant distribution */}
        <Col xs={24} lg={10}>
          <Card
            title={
              <Flex align="center" gap={8}>
                <ShopOutlined style={{ color: '#722ed1' }} />
                <span>Tenant Distribution</span>
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', height: '100%' }}
          >
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={tenantDistributionData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {tenantDistributionData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 13 }} />
                <Legend formatter={(v) => <span style={{ fontSize: 13, color: '#595959' }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Bottom row */}
      <Row gutter={[24, 24]}>
        {/* Recent tenants */}
        <Col xs={24} lg={14}>
          <Card
            title="Recent Tenants"
            extra={
              <Button type="link" onClick={() => router.push('/admin/tenants')} style={{ padding: 0 }}>
                View All
              </Button>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <Flex vertical gap={16}>
              {recentTenants.map((tenant) => (
                <Flex key={tenant.id} justify="space-between" align="center">
                  <Flex align="center" gap={12}>
                    <Avatar style={{ background: '#1890ff', flexShrink: 0 }}>
                      {tenant.name.charAt(0)}
                    </Avatar>
                    <div>
                      <Text strong style={{ display: 'block', fontSize: 14 }}>{tenant.name}</Text>
                      <Text style={{ color: '#8c8c8c', fontSize: 12 }}>{tenant.domain}</Text>
                    </div>
                  </Flex>
                  <Flex align="center" gap={8}>
                    <Text style={{ color: '#8c8c8c', fontSize: 12 }}>{tenant.users} users</Text>
                    <Tag color={tenantStatusColor[tenant.status]}>{tenant.status}</Tag>
                  </Flex>
                </Flex>
              ))}
            </Flex>
          </Card>
        </Col>

        {/* Recent activity + Quick actions */}
        <Col xs={24} lg={10}>
          <Flex vertical gap={24} style={{ height: '100%' }}>
            {/* Quick actions */}
            <Card
              title="Quick Actions"
              variant="borderless"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
            >
              <Flex wrap="wrap" gap={8}>
                <Button icon={<PlusOutlined />} onClick={() => router.push('/admin/tenants')}>
                  New Tenant
                </Button>
                <Button icon={<TeamOutlined />} onClick={() => router.push('/admin/users')}>
                  Manage Users
                </Button>
                <Button icon={<SafetyOutlined />} onClick={() => router.push('/admin/roles')}>
                  Edit Roles
                </Button>
                <Button icon={<AppstoreOutlined />} onClick={() => router.push('/admin/applications')}>
                  Applications
                </Button>
              </Flex>
            </Card>

            {/* Application insights */}
            <Card
              title="Application Insights"
              variant="borderless"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)', flex: 1 }}
              extra={
                <Select
                  defaultValue="app-1"
                  size="small"
                  style={{ width: 130 }}
                  options={[
                    { value: 'app-1', label: 'Analytics Hub' },
                    { value: 'app-2', label: 'CRM Suite' },
                    { value: 'app-3', label: 'Security Ops' },
                    { value: 'app-4', label: 'Data Warehouse' },
                  ]}
                />
              }
            >
              <Row gutter={[12, 12]}>
                <Col span={12}>
                  <div style={{ textAlign: 'center', padding: '12px 8px', background: '#f6ffed', borderRadius: 8 }}>
                    <Text strong style={{ fontSize: 24, color: '#52c41a', display: 'block' }}>4</Text>
                    <Text style={{ fontSize: 12, color: '#52c41a' }}>Active Tenants</Text>
                  </div>
                </Col>
                <Col span={12}>
                  <div style={{ textAlign: 'center', padding: '12px 8px', background: '#fff7e6', borderRadius: 8 }}>
                    <Text strong style={{ fontSize: 24, color: '#fa8c16', display: 'block' }}>2</Text>
                    <Text style={{ fontSize: 12, color: '#fa8c16' }}>Trial Access</Text>
                  </div>
                </Col>
                <Col span={24}>
                  <div style={{ textAlign: 'center', padding: '12px 8px', background: '#f5f5f5', borderRadius: 8 }}>
                    <Text strong style={{ fontSize: 24, color: '#8c8c8c', display: 'block' }}>{activeTenants}</Text>
                    <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Total Active</Text>
                  </div>
                </Col>
              </Row>
            </Card>
          </Flex>
        </Col>
      </Row>

      {/* Recent activity */}
      <Card
        title="Recent Activity"
        extra={
          <Button type="link" onClick={() => router.push('/admin/audit-logs')} style={{ padding: 0 }}>
            View All Logs
          </Button>
        }
        variant="borderless"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
      >
        <Flex vertical gap={0}>
          {recentActivity.map((log, idx) => (
            <div
              key={log.id}
              style={{
                padding: '12px 0',
                borderBottom: idx < recentActivity.length - 1 ? '1px solid #f0f0f0' : 'none',
              }}
            >
              <Flex justify="space-between" align="center">
                <Flex align="center" gap={12}>
                  <Tag color={actionTypeColors[log.action] || 'default'} style={{ fontSize: 12 }}>
                    {getActionLabel(log.action)}
                  </Tag>
                  <Text style={{ fontSize: 13, color: '#595959' }}>
                    <strong>{log.actor}</strong> → {log.target}
                  </Text>
                </Flex>
                <Text style={{ fontSize: 12, color: '#8c8c8c', flexShrink: 0 }}>
                  {formatRelativeTime(log.timestamp)}
                </Text>
              </Flex>
            </div>
          ))}
        </Flex>
      </Card>
    </Flex>
  );
}

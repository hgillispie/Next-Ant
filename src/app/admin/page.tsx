"use client";

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  Button,
  Card,
  Col,
  Flex,
  Row,
  Skeleton,
  Statistic,
  Tag,
  Typography,
  Avatar,
} from 'antd';
import {
  ShopOutlined,
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowRightOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import {
  useGetTenantsQuery,
  useGetUsersQuery,
  useGetRolesQuery,
  useGetApplicationsQuery,
  useGetAuditLogsQuery,
  useGetDashboardStatsQuery,
} from '../../store/api';

const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

const { Title, Text } = Typography;

const actionTagColors: Record<string, string> = {
  'user.created': 'success',
  'role.granted': 'processing',
  'app.access.modified': 'warning',
  'tenant.created': 'purple',
  'user.suspended': 'error',
  'permission.revoked': 'error',
};

function getActionLabel(action: string) {
  return action.split('.').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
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
  const { data: tenants = [], isLoading: tLoading } = useGetTenantsQuery();
  const { data: users = [], isLoading: uLoading } = useGetUsersQuery();
  const { data: roles = [] } = useGetRolesQuery();
  const { data: applications = [] } = useGetApplicationsQuery();
  const { data: auditLogs = [] } = useGetAuditLogsQuery();
  const { data: dashStats } = useGetDashboardStatsQuery();

  const activeUsers = users.filter((u) => u.status === 'active').length;
  const recentTenants = tenants.slice(0, 5);
  const recentActivity = auditLogs.slice(0, 5);

  const statCards = [
    { title: 'Total Tenants', value: tenants.length, icon: <ShopOutlined style={{ fontSize: 24 }} />, change: '+2 this month', color: '#1890ff', gradient: 'linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%)' },
    { title: 'Active Users', value: activeUsers, icon: <TeamOutlined style={{ fontSize: 24 }} />, change: '+18 this month', color: '#52c41a', gradient: 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)' },
    { title: 'Total Roles', value: roles.length, icon: <SafetyOutlined style={{ fontSize: 24 }} />, change: `${roles.filter((r) => r.scope === 'system').length} system`, color: '#722ed1', gradient: 'linear-gradient(135deg, #f9f0ff 0%, #efdbff 100%)' },
    { title: 'Applications', value: applications.length, icon: <AppstoreOutlined style={{ fontSize: 24 }} />, change: 'All active', color: '#fa8c16', gradient: 'linear-gradient(135deg, #fff7e6 0%, #ffe7ba 100%)' },
  ];

  const lineChartOptions = useMemo(() => ({
    chart: { type: 'area' as const, toolbar: { show: false }, sparkline: { enabled: false }, fontFamily: 'inherit', animations: { enabled: true, easing: 'easeinout' as const, speed: 800 } },
    stroke: { curve: 'smooth' as const, width: 3 },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 90, 100] } },
    colors: ['#1890ff'],
    xaxis: { categories: dashStats?.userGrowth.map((d) => d.month) || [], labels: { style: { colors: '#8c8c8c', fontSize: '12px' } } },
    yaxis: { labels: { style: { colors: '#8c8c8c', fontSize: '12px' } } },
    grid: { borderColor: '#f0f0f0', strokeDashArray: 3 },
    tooltip: { theme: 'light' },
    dataLabels: { enabled: false },
  }), [dashStats]);

  const lineSeries = useMemo(() => [{ name: 'Users', data: dashStats?.userGrowth.map((d) => d.users) || [] }], [dashStats]);

  const donutOptions = useMemo(() => ({
    chart: { type: 'donut' as const, animations: { enabled: true, animateGradually: { enabled: true, delay: 150 } } },
    labels: dashStats?.tenantDistribution.map((d) => d.name) || [],
    colors: dashStats?.tenantDistribution.map((d) => d.fill) || [],
    legend: { position: 'bottom' as const, fontSize: '13px' },
    plotOptions: { pie: { donut: { size: '65%', labels: { show: true, total: { show: true, label: 'Total', fontSize: '14px', fontWeight: 600 } } } } },
    dataLabels: { enabled: false },
    stroke: { width: 0 },
  }), [dashStats]);

  const donutSeries = useMemo(() => dashStats?.tenantDistribution.map((d) => d.value) || [], [dashStats]);

  const isLoading = tLoading || uLoading;

  return (
    <Flex vertical gap={24}>
      {/* Page header */}
      <div className="animate-fade-in-up">
        <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
          <div style={{ minWidth: 0 }}>
            <Flex align="center" gap={10}>
              <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #1890ff, #722ed1)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ThunderboltOutlined style={{ color: '#fff', fontSize: 18 }} />
              </div>
              <div>
                <Title level={3} style={{ margin: 0, color: '#1a1a2e' }}>Dashboard</Title>
                <Text style={{ color: '#8c8c8c', fontSize: 13 }}>Welcome back, Alex. Here&apos;s your platform overview.</Text>
              </div>
            </Flex>
          </div>
          <Flex gap={8} style={{ flexShrink: 0 }}>
            <Button icon={<PlusOutlined />} onClick={() => router.push('/admin/tenants')}>New Tenant</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => router.push('/admin/users')} style={{ background: 'linear-gradient(135deg, #1890ff, #40a9ff)', border: 'none' }}>New User</Button>
          </Flex>
        </Flex>
      </div>

      {/* Stat cards */}
      <Row gutter={[20, 20]}>
        {statCards.map((card, i) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <Card
              className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`}
              variant="borderless"
              style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, overflow: 'hidden' }}
              styles={{ body: { padding: 20 } }}
            >
              {isLoading ? (
                <Skeleton active paragraph={{ rows: 2 }} />
              ) : (
                <Flex align="flex-start" justify="space-between" gap={8}>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Text style={{ color: '#8c8c8c', fontSize: 13, display: 'block', marginBottom: 4 }}>{card.title}</Text>
                    <Statistic value={card.value} styles={{ content: { fontSize: 30, fontWeight: 700, color: '#1a1a2e' } }} />
                    <Flex align="center" gap={4} style={{ marginTop: 6 }}>
                      <ArrowUpOutlined style={{ color: card.color, fontSize: 11 }} />
                      <Text style={{ color: card.color, fontSize: 12, fontWeight: 500 }}>{card.change}</Text>
                    </Flex>
                  </div>
                  <div
                    className="stat-icon-wrap"
                    style={{
                      width: 52, height: 52, background: card.gradient, borderRadius: 14,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color, flexShrink: 0,
                    }}
                  >
                    {card.icon}
                  </div>
                </Flex>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts */}
      <Row gutter={[20, 20]}>
        <Col xs={24} lg={14}>
          <Card
            className="animate-fade-in-up delay-300"
            title={<Flex align="center" gap={8}><span style={{ width: 8, height: 8, background: '#1890ff', borderRadius: '50%', display: 'inline-block' }} />User Growth Trend</Flex>}
            variant="borderless"
            style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            {dashStats ? (
              <ReactApexChart options={lineChartOptions} series={lineSeries} type="area" height={260} />
            ) : (
              <Skeleton active paragraph={{ rows: 6 }} />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card
            className="animate-fade-in-up delay-400"
            title={<Flex align="center" gap={8}><span style={{ width: 8, height: 8, background: '#722ed1', borderRadius: '50%', display: 'inline-block' }} />Tenant Distribution</Flex>}
            variant="borderless"
            style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, height: '100%' }}
          >
            {dashStats ? (
              <ReactApexChart options={donutOptions} series={donutSeries} type="donut" height={260} />
            ) : (
              <Skeleton active paragraph={{ rows: 6 }} />
            )}
          </Card>
        </Col>
      </Row>

      {/* Bottom row */}
      <Row gutter={[20, 20]}>
        {/* Recent tenants */}
        <Col xs={24} lg={14}>
          <Card
            className="animate-fade-in-up delay-500"
            title="Recent Tenants"
            extra={<Button type="link" icon={<ArrowRightOutlined />} onClick={() => router.push('/admin/tenants')} style={{ padding: 0, fontSize: 13 }}>View All</Button>}
            variant="borderless"
            style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Flex vertical gap={0}>
              {recentTenants.map((tenant, idx) => (
                <div
                  key={tenant.id}
                  style={{
                    padding: '12px 0',
                    borderBottom: idx < recentTenants.length - 1 ? '1px solid #f5f5f5' : 'none',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  <Flex justify="space-between" align="center">
                    <Flex align="center" gap={12}>
                      <Avatar style={{ background: `linear-gradient(135deg, #1890ff, #722ed1)`, fontWeight: 600 }}>
                        {tenant.name.charAt(0)}
                      </Avatar>
                      <div>
                        <Text strong style={{ fontSize: 14, display: 'block' }}>{tenant.name}</Text>
                        <Text style={{ color: '#8c8c8c', fontSize: 12 }}>{tenant.domain} · {tenant.users} users</Text>
                      </div>
                    </Flex>
                    <Tag color={tenant.status === 'active' ? 'success' : tenant.status === 'trial' ? 'warning' : 'error'}>
                      {tenant.status}
                    </Tag>
                  </Flex>
                </div>
              ))}
            </Flex>
          </Card>
        </Col>

        {/* Activity feed */}
        <Col xs={24} lg={10}>
          <Card
            className="animate-fade-in-up delay-500"
            title="Recent Activity"
            extra={<Button type="link" icon={<ArrowRightOutlined />} onClick={() => router.push('/admin/audit-logs')} style={{ padding: 0, fontSize: 13 }}>All Logs</Button>}
            variant="borderless"
            style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, height: '100%' }}
          >
            <Flex vertical gap={0}>
              {recentActivity.map((log, idx) => (
                <div key={log.id} style={{ padding: '10px 0', borderBottom: idx < recentActivity.length - 1 ? '1px solid #f5f5f5' : 'none' }}>
                  <Flex justify="space-between" align="flex-start" gap={8}>
                    <Flex align="flex-start" gap={10} style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: actionTagColors[log.action] === 'success' ? '#52c41a' : actionTagColors[log.action] === 'error' ? '#ff4d4f' : '#1890ff', marginTop: 6, flexShrink: 0 }} />
                      <div style={{ minWidth: 0 }}>
                        <Text style={{ fontSize: 13, display: 'block' }}>
                          <strong>{log.actor}</strong> {getActionLabel(log.action).toLowerCase()}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{log.target}</Text>
                      </div>
                    </Flex>
                    <Text style={{ fontSize: 11, color: '#bfbfbf', flexShrink: 0, whiteSpace: 'nowrap' }}>{formatRelativeTime(log.timestamp)}</Text>
                  </Flex>
                </div>
              ))}
            </Flex>
          </Card>
        </Col>
      </Row>
    </Flex>
  );
}

"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import {
  Button,
  Card,
  Col,
  Flex,
  Progress,
  Row,
  Skeleton,
  Statistic,
  Tag,
  Tooltip,
  Typography,
  Avatar,
  Badge,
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
  RiseOutlined,
  FireOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  DatabaseOutlined,
  CloudServerOutlined,
  GlobalOutlined,
  BellOutlined,
  UserAddOutlined,
  EyeOutlined,
  RocketOutlined,
  StarFilled,
} from '@ant-design/icons';
import {
  useGetTenantsQuery,
  useGetUsersQuery,
  useGetRolesQuery,
  useGetApplicationsQuery,
  useGetAuditLogsQuery,
  useGetDashboardStatsQuery,
} from '../../store/api';

const ApexChart = dynamic(() => import('@/components/common/ApexChart'), { ssr: false });

import { formatRelativeTime, getActionLabel } from '@/utils';

const { Title, Text } = Typography;

const actionIconMap: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  'user.created': { icon: <UserAddOutlined />, color: '#52c41a', bg: 'rgba(82,196,26,0.12)' },
  'role.granted': { icon: <SafetyOutlined />, color: '#1890ff', bg: 'rgba(24,144,255,0.12)' },
  'app.access.modified': { icon: <AppstoreOutlined />, color: '#fa8c16', bg: 'rgba(250,140,22,0.12)' },
  'tenant.created': { icon: <ShopOutlined />, color: '#722ed1', bg: 'rgba(114,46,209,0.12)' },
  'user.suspended': { icon: <BellOutlined />, color: '#ff4d4f', bg: 'rgba(255,77,79,0.12)' },
  'permission.revoked': { icon: <SafetyOutlined />, color: '#ff4d4f', bg: 'rgba(255,77,79,0.12)' },
};

const defaultActionStyle = { icon: <ClockCircleOutlined />, color: '#8c8c8c', bg: 'rgba(140,140,140,0.12)' };

// Mini sparkline generator
const sparklineOptions = (color: string): ApexCharts.ApexOptions => ({
  chart: {
    type: 'area',
    sparkline: { enabled: true },
    animations: { enabled: true, speed: 600 },
  },
  stroke: { curve: 'smooth', width: 2 },
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.5, opacityTo: 0, stops: [0, 100] } },
  colors: [color],
  tooltip: { enabled: false },
});

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};

export default function DashboardPage() {
  const router = useRouter();
  const { data: tenants = [], isLoading: tLoading } = useGetTenantsQuery();
  const { data: users = [], isLoading: uLoading } = useGetUsersQuery();
  const { data: roles = [] } = useGetRolesQuery();
  const { data: applications = [] } = useGetApplicationsQuery();
  const { data: auditLogs = [] } = useGetAuditLogsQuery();
  const { data: dashStats } = useGetDashboardStatsQuery();

  const [now, setNow] = useState<Date | null>(null);
  const [greeting, setGreeting] = useState<string>('Welcome');
  useEffect(() => {
    setNow(new Date());
    setGreeting(getGreeting());
    const t = setInterval(() => {
      setNow(new Date());
      setGreeting(getGreeting());
    }, 60_000);
    return () => clearInterval(t);
  }, []);

  const activeUsers = users.filter((u) => u.status === 'active').length;
  const activeTenants = tenants.filter((t) => t.status === 'active').length;
  const trialTenants = tenants.filter((t) => t.status === 'trial').length;
  const recentTenants = tenants.slice(0, 5);
  const recentActivity = auditLogs.slice(0, 6);

  const statCards = [
    {
      title: 'Total Tenants',
      value: tenants.length,
      icon: <ShopOutlined style={{ fontSize: 22 }} />,
      change: '+12.5%',
      subtitle: '+2 this month',
      color: '#1890ff',
      gradient: 'linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%)',
      spark: [8, 10, 9, 12, 14, 13, 16, 18, 17, 20],
      progress: 72,
    },
    {
      title: 'Active Users',
      value: activeUsers,
      icon: <TeamOutlined style={{ fontSize: 22 }} />,
      change: '+8.2%',
      subtitle: '+18 this month',
      color: '#52c41a',
      gradient: 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)',
      spark: [20, 22, 25, 24, 28, 30, 29, 33, 35, 38],
      progress: 85,
    },
    {
      title: 'Security Roles',
      value: roles.length,
      icon: <SafetyOutlined style={{ fontSize: 22 }} />,
      change: '+3.1%',
      subtitle: `${roles.filter((r) => r.scope === 'system').length} system-level`,
      color: '#722ed1',
      gradient: 'linear-gradient(135deg, #f9f0ff 0%, #efdbff 100%)',
      spark: [5, 6, 6, 7, 7, 8, 8, 9, 10, 10],
      progress: 60,
    },
    {
      title: 'Applications',
      value: applications.length,
      icon: <AppstoreOutlined style={{ fontSize: 22 }} />,
      change: '100%',
      subtitle: 'All operational',
      color: '#fa8c16',
      gradient: 'linear-gradient(135deg, #fff7e6 0%, #ffe7ba 100%)',
      spark: [10, 10, 11, 11, 12, 12, 12, 13, 13, 14],
      progress: 100,
    },
  ];

  const lineChartOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: 'area',
      toolbar: { show: false },
      fontFamily: 'inherit',
      animations: { enabled: true, easing: 'easeinout', speed: 900 },
      dropShadow: { enabled: true, top: 4, left: 0, blur: 8, color: '#1890ff', opacity: 0.15 },
    },
    stroke: { curve: 'smooth', width: 3 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.5,
        opacityTo: 0.02,
        stops: [0, 90, 100],
        colorStops: [
          [{ offset: 0, color: '#1890ff', opacity: 0.5 }, { offset: 100, color: '#1890ff', opacity: 0 }],
        ],
      },
    },
    colors: ['#1890ff'],
    xaxis: {
      categories: dashStats?.userGrowth.map((d) => d.month) || [],
      labels: { style: { colors: '#8c8c8c', fontSize: '12px' } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { labels: { style: { colors: '#8c8c8c', fontSize: '12px' } } },
    grid: { borderColor: '#f0f0f0', strokeDashArray: 4, padding: { left: 10, right: 10 } },
    tooltip: { theme: 'light' },
    dataLabels: { enabled: false },
    markers: { size: 0, hover: { size: 6 } },
  }), [dashStats]);

  const lineSeries = useMemo(
    () => [{ name: 'Users', data: dashStats?.userGrowth.map((d) => d.users) || [] }],
    [dashStats],
  );

  const donutOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: 'donut',
      animations: { enabled: true, animateGradually: { enabled: true, delay: 150 }, speed: 700 },
    },
    labels: dashStats?.tenantDistribution.map((d) => d.name) || [],
    colors: dashStats?.tenantDistribution.map((d) => d.fill) || [],
    legend: { position: 'bottom', fontSize: '13px', markers: { size: 6 } },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            name: { fontSize: '13px', color: '#8c8c8c' },
            value: { fontSize: '24px', fontWeight: 700, color: '#1a1a2e' },
            total: { show: true, label: 'Total', fontSize: '13px', fontWeight: 600, color: '#8c8c8c' },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    stroke: { width: 3, colors: ['#fff'] },
  }), [dashStats]);

  const donutSeries = useMemo(
    () => dashStats?.tenantDistribution.map((d) => d.value) || [],
    [dashStats],
  );

  const isLoading = tLoading || uLoading;

  const systemMetrics = [
    { label: 'API Uptime', value: 99.98, suffix: '%', color: '#52c41a', icon: <CloudServerOutlined /> },
    { label: 'Avg Response', value: 142, suffix: 'ms', color: '#1890ff', icon: <ThunderboltOutlined />, percent: 85 },
    { label: 'DB Health', value: 98, suffix: '%', color: '#722ed1', icon: <DatabaseOutlined /> },
    { label: 'CDN Regions', value: 12, suffix: '', color: '#fa8c16', icon: <GlobalOutlined /> },
  ];

  const quickActions = [
    { label: 'New Tenant', icon: <ShopOutlined />, color: '#1890ff', bg: 'linear-gradient(135deg, #e6f7ff, #bae7ff)', path: '/admin/tenants' },
    { label: 'Invite User', icon: <UserAddOutlined />, color: '#52c41a', bg: 'linear-gradient(135deg, #f6ffed, #d9f7be)', path: '/admin/users' },
    { label: 'Manage Roles', icon: <SafetyOutlined />, color: '#722ed1', bg: 'linear-gradient(135deg, #f9f0ff, #efdbff)', path: '/admin/roles' },
    { label: 'View Logs', icon: <EyeOutlined />, color: '#fa8c16', bg: 'linear-gradient(135deg, #fff7e6, #ffe7ba)', path: '/admin/audit-logs' },
  ];

  return (
    <Flex vertical gap={20}>
      {/* Hero banner */}
      <div
        className="animate-fade-in-up hero-gradient"
        style={{
          borderRadius: 16,
          padding: '28px 32px',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(24,144,255,0.25)',
        }}
      >
        {/* Decorative animated blobs */}
        <div
          className="animate-float"
          style={{
            position: 'absolute', top: -40, right: -20, width: 180, height: 180,
            background: 'radial-gradient(circle, rgba(255,255,255,0.22), transparent 70%)',
            borderRadius: '50%', pointerEvents: 'none',
          }}
        />
        <div
          className="animate-spin-slow"
          style={{
            position: 'absolute', bottom: -60, right: 120, width: 120, height: 120,
            background: 'radial-gradient(circle, rgba(255,255,255,0.12), transparent 70%)',
            borderRadius: '50%', pointerEvents: 'none',
          }}
        />

        <Flex justify="space-between" align="center" gap={16} wrap="wrap" style={{ position: 'relative' }}>
          <div style={{ minWidth: 0 }}>
            <Flex align="center" gap={8} style={{ marginBottom: 6 }}>
              <Badge status="processing" color="#fff" />
              <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase', fontWeight: 600 }}>
                {greeting}, Alex
              </Text>
            </Flex>
            <Title level={2} style={{ color: '#fff', margin: 0, fontWeight: 700, letterSpacing: -0.5 }}>
              Welcome to the Command Center
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, display: 'block', marginTop: 4 }}>
              {now ? now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
              {' · '}
              <FireOutlined /> {activeTenants} active tenants &nbsp;·&nbsp; <StarFilled style={{ color: '#ffd666' }} /> {trialTenants} trials
            </Text>
          </div>
          <Flex gap={10} wrap="wrap">
            <Button
              size="large"
              icon={<PlusOutlined />}
              onClick={() => router.push('/admin/tenants')}
              style={{ background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)', color: '#fff', backdropFilter: 'blur(10px)' }}
            >
              New Tenant
            </Button>
            <Button
              size="large"
              icon={<RocketOutlined />}
              onClick={() => router.push('/admin/users')}
              style={{ background: '#fff', color: '#1890ff', border: 'none', fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
            >
              Invite Users
            </Button>
          </Flex>
        </Flex>
      </div>

      {/* Stat cards with sparklines */}
      <Row gutter={[20, 20]}>
        {statCards.map((card, i) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <Card
              className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`}
              variant="borderless"
              style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14, overflow: 'hidden', position: 'relative' }}
              styles={{ body: { padding: 20 } }}
            >
              {/* Decorative corner gradient */}
              <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100, background: card.gradient, opacity: 0.6, borderRadius: '0 0 0 100%', pointerEvents: 'none' }} />

              {isLoading ? (
                <Skeleton active paragraph={{ rows: 2 }} />
              ) : (
                <Flex vertical gap={8} style={{ position: 'relative' }}>
                  <Flex align="center" justify="space-between">
                    <div
                      className="stat-icon-wrap"
                      style={{
                        width: 44, height: 44, background: card.gradient, borderRadius: 12,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', color: card.color,
                      }}
                    >
                      {card.icon}
                    </div>
                    <Tag
                      color={card.color}
                      style={{
                        background: `${card.color}15`, border: `1px solid ${card.color}30`,
                        color: card.color, fontWeight: 600, fontSize: 11, borderRadius: 6, margin: 0,
                      }}
                    >
                      <ArrowUpOutlined style={{ fontSize: 10 }} /> {card.change}
                    </Tag>
                  </Flex>
                  <div>
                    <Text style={{ color: '#8c8c8c', fontSize: 13, display: 'block', marginBottom: 2 }}>{card.title}</Text>
                    <Statistic
                      value={card.value}
                      styles={{ content: { fontSize: 28, fontWeight: 700, color: '#1a1a2e', lineHeight: 1.2 } }}
                    />
                    <Text style={{ color: '#8c8c8c', fontSize: 11 }}>{card.subtitle}</Text>
                  </div>
                  <div style={{ height: 40, marginTop: -4, marginLeft: -8, marginRight: -8 }}>
                    <ApexChart
                      options={sparklineOptions(card.color)}
                      series={[{ name: card.title, data: card.spark }]}
                      type="area"
                      height={40}
                    />
                  </div>
                  <Progress
                    percent={card.progress}
                    showInfo={false}
                    strokeColor={card.color}
                    railColor={`${card.color}15`}
                    size={['100%', 4]}
                  />
                </Flex>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts + system health */}
      <Row gutter={[20, 20]}>
        <Col xs={24} lg={16}>
          <Card
            className="animate-fade-in-up delay-300"
            variant="borderless"
            style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14 }}
            styles={{ body: { padding: 20 } }}
            title={
              <Flex align="center" justify="space-between">
                <Flex align="center" gap={10}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #1890ff, #40a9ff)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <RiseOutlined style={{ color: '#fff', fontSize: 16 }} />
                  </div>
                  <div>
                    <Text strong style={{ fontSize: 15 }}>User Growth Trend</Text>
                    <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>Last 12 months</Text>
                  </div>
                </Flex>
                <Flex gap={6}>
                  <Tag color="blue" style={{ margin: 0 }}>Monthly</Tag>
                </Flex>
              </Flex>
            }
          >
            {dashStats ? (
              <ApexChart options={lineChartOptions} series={lineSeries} type="area" height={280} />
            ) : (
              <Skeleton active paragraph={{ rows: 6 }} />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card
            className="animate-fade-in-up delay-400"
            variant="borderless"
            style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14, height: '100%' }}
            styles={{ body: { padding: 20 } }}
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #52c41a, #73d13d)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircleFilled style={{ color: '#fff', fontSize: 16 }} />
                </div>
                <div>
                  <Text strong style={{ fontSize: 15 }}>System Health</Text>
                  <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>All systems operational</Text>
                </div>
              </Flex>
            }
          >
            <Flex vertical gap={16}>
              {systemMetrics.map((m, idx) => (
                <div key={m.label} className={`animate-slide-in-left delay-${(idx + 1) * 100}`}>
                  <Flex justify="space-between" align="center" style={{ marginBottom: 6 }}>
                    <Flex align="center" gap={8}>
                      <div style={{ width: 26, height: 26, borderRadius: 7, background: `${m.color}15`, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                        {m.icon}
                      </div>
                      <Text style={{ fontSize: 13 }}>{m.label}</Text>
                    </Flex>
                    <Text strong style={{ fontSize: 14, color: m.color }}>
                      {m.value}{m.suffix}
                    </Text>
                  </Flex>
                  <Progress
                    percent={m.percent ?? (typeof m.value === 'number' && m.suffix === '%' ? m.value : 90)}
                    showInfo={false}
                    strokeColor={{ from: m.color, to: `${m.color}99` }}
                    railColor={`${m.color}10`}
                    size={['100%', 6]}
                  />
                </div>
              ))}
            </Flex>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row gutter={[16, 16]} className="animate-fade-in-up delay-400">
        {quickActions.map((a, i) => (
          <Col xs={12} sm={6} key={a.label}>
            <Card
              hoverable
              onClick={() => router.push(a.path)}
              variant="borderless"
              className={`feature-card animate-bounce-in delay-${(i + 1) * 100}`}
              style={{ borderRadius: 14, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', cursor: 'pointer' }}
              styles={{ body: { padding: 18 } }}
            >
              <Flex align="center" gap={12}>
                <div
                  className="stat-icon-wrap"
                  style={{
                    width: 46, height: 46, borderRadius: 12, background: a.bg,
                    color: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                  }}
                >
                  {a.icon}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Text strong style={{ fontSize: 14, display: 'block', color: '#1a1a2e' }}>{a.label}</Text>
                  <Text style={{ fontSize: 11, color: '#8c8c8c' }}>Quick action</Text>
                </div>
                <ArrowRightOutlined style={{ color: a.color }} />
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Bottom row */}
      <Row gutter={[20, 20]}>
        {/* Tenant distribution + recent */}
        <Col xs={24} lg={10}>
          <Card
            className="animate-fade-in-up delay-500"
            variant="borderless"
            style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14, height: '100%' }}
            styles={{ body: { padding: 20 } }}
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #722ed1, #b37feb)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AppstoreOutlined style={{ color: '#fff', fontSize: 16 }} />
                </div>
                <div>
                  <Text strong style={{ fontSize: 15 }}>Tenant Distribution</Text>
                  <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>By plan tier</Text>
                </div>
              </Flex>
            }
          >
            {dashStats ? (
              <ApexChart options={donutOptions} series={donutSeries} type="donut" height={260} />
            ) : (
              <Skeleton active paragraph={{ rows: 6 }} />
            )}
          </Card>
        </Col>

        {/* Recent tenants */}
        <Col xs={24} lg={14}>
          <Card
            className="animate-fade-in-up delay-500"
            variant="borderless"
            style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14, height: '100%' }}
            styles={{ body: { padding: 20 } }}
            title={
              <Flex align="center" justify="space-between">
                <Flex align="center" gap={10}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #fa8c16, #ffa940)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShopOutlined style={{ color: '#fff', fontSize: 16 }} />
                  </div>
                  <div>
                    <Text strong style={{ fontSize: 15 }}>Recent Tenants</Text>
                    <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>Latest additions</Text>
                  </div>
                </Flex>
                <Button
                  type="link"
                  icon={<ArrowRightOutlined />}
                  onClick={() => router.push('/admin/tenants')}
                  style={{ padding: 0, fontSize: 13 }}
                >
                  View All
                </Button>
              </Flex>
            }
          >
            <Flex vertical gap={4}>
              {recentTenants.map((tenant, idx) => {
                const maxUsers = Math.max(...tenants.map((t) => t.users), 1);
                const pct = Math.round((tenant.users / maxUsers) * 100);
                const gradients = [
                  'linear-gradient(135deg, #1890ff, #722ed1)',
                  'linear-gradient(135deg, #52c41a, #73d13d)',
                  'linear-gradient(135deg, #fa8c16, #ffa940)',
                  'linear-gradient(135deg, #eb2f96, #ff85c0)',
                  'linear-gradient(135deg, #722ed1, #b37feb)',
                ];
                return (
                  <div
                    key={tenant.id}
                    className={`animate-slide-in-left delay-${((idx % 5) + 1) * 100}`}
                    onClick={() => router.push(`/admin/tenants/${tenant.id}`)}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      border: '1px solid transparent',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#fafafa';
                      e.currentTarget.style.borderColor = '#f0f0f0';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <Flex justify="space-between" align="center" gap={12}>
                      <Flex align="center" gap={12} style={{ minWidth: 0, flex: 1 }}>
                        <Avatar size={40} style={{ background: gradients[idx % gradients.length], fontWeight: 700, fontSize: 15, flexShrink: 0 }}>
                          {tenant.name.charAt(0)}
                        </Avatar>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <Flex align="center" gap={6}>
                            <Text strong style={{ fontSize: 14 }}>{tenant.name}</Text>
                            <Tag
                              color={tenant.plan === 'enterprise' ? 'purple' : tenant.plan === 'professional' ? 'blue' : 'default'}
                              style={{ margin: 0, fontSize: 10, lineHeight: '16px', padding: '0 6px' }}
                            >
                              {tenant.plan}
                            </Tag>
                          </Flex>
                          <Text style={{ color: '#8c8c8c', fontSize: 12, display: 'block' }}>{tenant.domain}</Text>
                          <Progress
                            percent={pct}
                            showInfo={false}
                            size={['100%', 3]}
                            strokeColor={gradients[idx % gradients.length]}
                            railColor="#f0f0f0"
                            style={{ marginTop: 4 }}
                          />
                        </div>
                      </Flex>
                      <Flex vertical align="flex-end" gap={4} style={{ flexShrink: 0 }}>
                        <Tooltip title="Active users">
                          <Text strong style={{ fontSize: 14 }}>
                            <TeamOutlined style={{ color: '#8c8c8c', marginRight: 4, fontSize: 12 }} />
                            {tenant.users}
                          </Text>
                        </Tooltip>
                        <Badge
                          status={tenant.status === 'active' ? 'success' : tenant.status === 'trial' ? 'warning' : 'error'}
                          text={<Text style={{ fontSize: 11, textTransform: 'capitalize' }}>{tenant.status}</Text>}
                        />
                      </Flex>
                    </Flex>
                  </div>
                );
              })}
            </Flex>
          </Card>
        </Col>
      </Row>

      {/* Activity timeline */}
      <Card
        className="animate-fade-in-up delay-500"
        variant="borderless"
        style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderRadius: 14 }}
        styles={{ body: { padding: 20 } }}
        title={
          <Flex align="center" justify="space-between">
            <Flex align="center" gap={10}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #eb2f96, #ff85c0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ThunderboltOutlined style={{ color: '#fff', fontSize: 16 }} />
              </div>
              <div>
                <Text strong style={{ fontSize: 15 }}>Live Activity Feed</Text>
                <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>
                  <Badge status="processing" /> Real-time updates
                </Text>
              </div>
            </Flex>
            <Button type="link" icon={<ArrowRightOutlined />} onClick={() => router.push('/admin/audit-logs')} style={{ padding: 0, fontSize: 13 }}>
              All Logs
            </Button>
          </Flex>
        }
      >
        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: 19, top: 10, bottom: 10, width: 2, background: 'linear-gradient(to bottom, #e6f7ff, #f9f0ff, transparent)' }} />
          <Flex vertical gap={14}>
            {recentActivity.map((log, idx) => {
              const a = actionIconMap[log.action] || defaultActionStyle;
              return (
                <div
                  key={log.id}
                  className={`animate-slide-in-left delay-${((idx % 5) + 1) * 100}`}
                  style={{ position: 'relative', paddingLeft: 52 }}
                >
                  <div
                    style={{
                      position: 'absolute', left: 0, top: 0,
                      width: 40, height: 40, borderRadius: 10,
                      background: a.bg, color: a.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '3px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                      zIndex: 1,
                    }}
                  >
                    {a.icon}
                  </div>
                  <Flex justify="space-between" align="flex-start" gap={8}>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <Text style={{ fontSize: 13, display: 'block' }}>
                        <Text strong>{log.actor}</Text>{' '}
                        <Text style={{ color: '#595959' }}>{getActionLabel(log.action).toLowerCase()}</Text>
                      </Text>
                      <Text style={{ fontSize: 12, color: '#8c8c8c', display: 'block', marginTop: 2 }}>
                        {log.target}
                      </Text>
                    </div>
                    <Tooltip title={new Date(log.timestamp).toLocaleString()}>
                      <Text style={{ fontSize: 11, color: '#bfbfbf', flexShrink: 0, whiteSpace: 'nowrap' }}>
                        <ClockCircleOutlined /> {formatRelativeTime(log.timestamp)}
                      </Text>
                    </Tooltip>
                  </Flex>
                </div>
              );
            })}
          </Flex>
        </div>
      </Card>
    </Flex>
  );
}

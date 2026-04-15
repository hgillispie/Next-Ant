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
  Typography,
} from 'antd';
import {
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  RocketOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
  ShopOutlined,
  LockOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const features = [
  {
    icon: <ShopOutlined style={{ fontSize: 28, color: '#1890ff' }} />,
    title: 'Centralized Tenant Management',
    description:
      'Onboard, configure, and monitor all your tenant organizations from a single, unified control plane.',
    bg: '#e6f4ff',
  },
  {
    icon: <TeamOutlined style={{ fontSize: 28, color: '#52c41a' }} />,
    title: 'Granular User Control',
    description:
      'Manage users, assign roles, and control access at an individual level across every tenant.',
    bg: '#f6ffed',
  },
  {
    icon: <SafetyOutlined style={{ fontSize: 28, color: '#722ed1' }} />,
    title: 'Role-Based Permissions',
    description:
      'Define custom roles with precise permissions, ensuring the right people access the right resources.',
    bg: '#f9f0ff',
  },
  {
    icon: <AppstoreOutlined style={{ fontSize: 28, color: '#fa8c16' }} />,
    title: 'Multi-Application Support',
    description:
      'Manage access to multiple applications and control which tenants and users can use each platform.',
    bg: '#fff7e6',
  },
  {
    icon: <FileTextOutlined style={{ fontSize: 28, color: '#08979c' }} />,
    title: 'Comprehensive Audit Logging',
    description:
      'Every action is tracked and timestamped, giving you complete visibility into platform activity.',
    bg: '#e6fffb',
  },
  {
    icon: <LockOutlined style={{ fontSize: 28, color: '#eb2f96' }} />,
    title: 'Enterprise-Grade Security',
    description:
      'Built with security-first principles including session management, IP controls, and 2FA support.',
    bg: '#fff0f6',
  },
];

const platformStats = [
  { title: 'Tenants Managed', value: 6, suffix: '+' },
  { title: 'Active Users', value: 311, suffix: '' },
  { title: 'Applications', value: 4, suffix: '' },
  { title: 'Audit Events', value: 15000, suffix: '+' },
];

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Hero Section */}
      <div
        className="hero-gradient"
        style={{ padding: '80px 24px', textAlign: 'center', color: '#fff' }}
      >
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Flex justify="center" align="center" gap={12} style={{ marginBottom: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <RocketOutlined style={{ fontSize: 24, color: '#fff' }} />
            </div>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, letterSpacing: 3, textTransform: 'uppercase' }}>
              Multi-Tenant Admin Portal
            </Text>
          </Flex>
          <Title level={1} style={{ color: '#fff', fontSize: 48, margin: '0 0 16px', lineHeight: 1.2 }}>
            Manage Your Entire Platform<br />from One Place
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, marginBottom: 40 }}>
            A unified admin control plane for multi-tenant SaaS applications.
            Manage tenants, users, roles, permissions, and applications with
            enterprise-grade security and complete audit trails.
          </Paragraph>
          <Flex justify="center" gap="middle" wrap="wrap">
            <Button
              type="primary"
              size="large"
              icon={<ArrowRightOutlined />}
              onClick={() => router.push('/login')}
              style={{
                background: '#fff',
                color: '#1890ff',
                borderColor: '#fff',
                fontWeight: 600,
                height: 48,
                padding: '0 32px',
                fontSize: 16,
              }}
            >
              Get Started
            </Button>
            <Button
              size="large"
              onClick={() => router.push('/admin')}
              style={{
                borderColor: 'rgba(255,255,255,0.6)',
                color: '#fff',
                height: 48,
                padding: '0 32px',
                fontSize: 16,
                background: 'transparent',
              }}
            >
              View Demo
            </Button>
          </Flex>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
          <Row gutter={[24, 24]}>
            {platformStats.map((stat) => (
              <Col xs={12} sm={6} key={stat.title}>
                <div style={{ textAlign: 'center' }}>
                  <Statistic
                    title={<span style={{ color: '#8c8c8c', fontSize: 13 }}>{stat.title}</span>}
                    value={stat.value}
                    suffix={stat.suffix}
                    styles={{ content: { fontSize: 32, fontWeight: 700, color: '#1890ff' } }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Title level={2} style={{ color: '#262626', marginBottom: 12 }}>
            Everything You Need to Manage Your Platform
          </Title>
          <Paragraph style={{ color: '#595959', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
            Built for enterprise teams that need full control over their multi-tenant
            SaaS infrastructure.
          </Paragraph>
        </div>
        <Row gutter={[24, 24]}>
          {features.map((f) => (
            <Col xs={24} sm={12} md={8} key={f.title}>
              <Card
                className="feature-card"
                style={{ height: '100%', border: '1px solid #f0f0f0' }}
                styles={{ body: { padding: 28 } }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    background: f.bg,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  {f.icon}
                </div>
                <Title level={5} style={{ margin: '0 0 8px', color: '#262626' }}>
                  {f.title}
                </Title>
                <Paragraph style={{ margin: 0, color: '#595959', lineHeight: 1.6 }}>
                  {f.description}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* CTA Section */}
      <div style={{ background: '#001529', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <Title level={2} style={{ color: '#fff', marginBottom: 16 }}>
            Ready to Take Control?
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, marginBottom: 32 }}>
            Sign in to access the full admin portal and start managing your platform.
          </Paragraph>
          <Flex justify="center" gap="middle" wrap="wrap" style={{ marginBottom: 32 }}>
            {['Multi-tenant isolation', 'Role-based access', 'Real-time audit logs', 'Enterprise security'].map((item) => (
              <Flex key={item} align="center" gap={6}>
                <CheckCircleFilled style={{ color: '#52c41a', fontSize: 14 }} />
                <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>{item}</Text>
              </Flex>
            ))}
          </Flex>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            onClick={() => router.push('/login')}
            style={{ height: 48, padding: '0 40px', fontSize: 16, fontWeight: 600 }}
          >
            Sign In to Admin Portal
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#000c17', padding: '20px 24px', textAlign: 'center' }}>
        <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
          © {new Date().getFullYear()} Admin Portal. Enterprise Multi-Tenant Management Platform.
        </Text>
      </div>
    </div>
  );
}

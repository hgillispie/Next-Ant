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
  ThunderboltOutlined,
  CloudOutlined,
  DashboardOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const features = [
  {
    icon: <ShopOutlined style={{ fontSize: 28, color: '#1890ff' }} />,
    title: 'Centralized Tenant Management',
    description: 'Onboard, configure, and monitor all your tenant organizations from a single, unified control plane.',
    bg: 'linear-gradient(135deg, #e6f4ff 0%, #bae0ff 100%)',
  },
  {
    icon: <TeamOutlined style={{ fontSize: 28, color: '#52c41a' }} />,
    title: 'Granular User Control',
    description: 'Manage users, assign roles, and control access at an individual level across every tenant.',
    bg: 'linear-gradient(135deg, #f6ffed 0%, #d9f7be 100%)',
  },
  {
    icon: <SafetyOutlined style={{ fontSize: 28, color: '#722ed1' }} />,
    title: 'Role-Based Permissions',
    description: 'Define custom roles with precise permissions, ensuring the right people access the right resources.',
    bg: 'linear-gradient(135deg, #f9f0ff 0%, #efdbff 100%)',
  },
  {
    icon: <AppstoreOutlined style={{ fontSize: 28, color: '#fa8c16' }} />,
    title: 'Multi-Application Support',
    description: 'Manage access to multiple applications and control which tenants and users can use each platform.',
    bg: 'linear-gradient(135deg, #fff7e6 0%, #ffd591 100%)',
  },
  {
    icon: <FileTextOutlined style={{ fontSize: 28, color: '#08979c' }} />,
    title: 'Comprehensive Audit Logging',
    description: 'Every action is tracked and timestamped, giving you complete visibility into platform activity.',
    bg: 'linear-gradient(135deg, #e6fffb 0%, #b5f5ec 100%)',
  },
  {
    icon: <LockOutlined style={{ fontSize: 28, color: '#eb2f96' }} />,
    title: 'Enterprise-Grade Security',
    description: 'Built with security-first principles including session management, IP controls, and 2FA support.',
    bg: 'linear-gradient(135deg, #fff0f6 0%, #ffd6e7 100%)',
  },
];

const platformStats = [
  { title: 'Tenants Managed', value: 6, suffix: '+', icon: <ShopOutlined />, color: '#1890ff' },
  { title: 'Active Users', value: 311, suffix: '', icon: <TeamOutlined />, color: '#52c41a' },
  { title: 'Applications', value: 4, suffix: '', icon: <AppstoreOutlined />, color: '#722ed1' },
  { title: 'Audit Events', value: 15000, suffix: '+', icon: <FileTextOutlined />, color: '#fa8c16' },
];

const techStack = [
  { icon: <ThunderboltOutlined />, label: 'Real-time Updates', color: '#1890ff' },
  { icon: <CloudOutlined />, label: 'Cloud Native', color: '#52c41a' },
  { icon: <LockOutlined />, label: 'SOC 2 Compliant', color: '#722ed1' },
  { icon: <DashboardOutlined />, label: 'Analytics Built-in', color: '#fa8c16' },
];

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Hero Section */}
      <div className="hero-gradient" style={{ padding: '100px 24px 80px', textAlign: 'center', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -60, width: 300, height: 300, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '40%', left: '10%', width: 200, height: 200, background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }} />

        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Flex justify="center" align="center" gap={12} style={{ marginBottom: 20 }} className="animate-fade-in-up">
            <div
              className="animate-float"
              style={{
                width: 56,
                height: 56,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <RocketOutlined style={{ fontSize: 28, color: '#fff' }} />
            </div>
          </Flex>
          <Text className="animate-fade-in-up delay-100" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, letterSpacing: 4, textTransform: 'uppercase', display: 'block', marginBottom: 16 }}>
            Multi-Tenant Admin Portal
          </Text>
          <Title level={1} className="animate-fade-in-up delay-200" style={{ color: '#fff', fontSize: 52, margin: '0 0 20px', lineHeight: 1.15, fontWeight: 700 }}>
            Manage Your Entire Platform<br />from One Place
          </Title>
          <Paragraph className="animate-fade-in-up delay-300" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 18, marginBottom: 40, maxWidth: 600, margin: '0 auto 40px' }}>
            A unified admin control plane for multi-tenant SaaS applications.
            Manage tenants, users, roles, permissions, and applications with
            enterprise-grade security and complete audit trails.
          </Paragraph>
          <Flex justify="center" gap="middle" wrap="wrap" className="animate-fade-in-up delay-400">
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
                height: 52,
                padding: '0 36px',
                fontSize: 16,
                borderRadius: 12,
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              }}
            >
              Get Started
            </Button>
            <Button
              size="large"
              onClick={() => router.push('/admin')}
              style={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: '#fff',
                height: 52,
                padding: '0 36px',
                fontSize: 16,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 12,
              }}
            >
              View Demo
            </Button>
          </Flex>

          {/* Tech badges */}
          <Flex justify="center" gap={12} wrap="wrap" style={{ marginTop: 48 }} className="animate-fade-in-up delay-500">
            {techStack.map((tech) => (
              <div
                key={tech.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.12)',
                  borderRadius: 20,
                  border: '1px solid rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                {tech.icon} {tech.label}
              </div>
            ))}
          </Flex>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px' }}>
          <Row gutter={[24, 24]}>
            {platformStats.map((stat, idx) => (
              <Col xs={12} sm={6} key={stat.title}>
                <Card
                  className={`stat-card animate-fade-in-up delay-${(idx + 1) * 100}`}
                  variant="borderless"
                  style={{ textAlign: 'center', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
                  styles={{ body: { padding: '24px 16px' } }}
                >
                  <div
                    className="stat-icon-wrap"
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: `${stat.color}10`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                      fontSize: 22,
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </div>
                  <Statistic
                    title={<span style={{ color: '#8c8c8c', fontSize: 13 }}>{stat.title}</span>}
                    value={stat.value}
                    suffix={stat.suffix}
                    styles={{ content: { fontSize: 32, fontWeight: 700, color: stat.color } }}
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <Title level={2} className="animate-fade-in-up" style={{ color: '#262626', marginBottom: 12, fontSize: 36 }}>
            Everything You Need to Manage Your Platform
          </Title>
          <Paragraph className="animate-fade-in-up delay-100" style={{ color: '#595959', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
            Built for enterprise teams that need full control over their multi-tenant SaaS infrastructure.
          </Paragraph>
        </div>
        <Row gutter={[24, 24]}>
          {features.map((f, idx) => (
            <Col xs={24} sm={12} md={8} key={f.title}>
              <Card
                className={`feature-card animate-fade-in-up delay-${(idx + 1) * 100}`}
                style={{ height: '100%', border: '1px solid #f0f0f0', borderRadius: 16 }}
                styles={{ body: { padding: 28 } }}
              >
                <div
                  className="stat-icon-wrap"
                  style={{
                    width: 56,
                    height: 56,
                    background: f.bg,
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}
                >
                  {f.icon}
                </div>
                <Title level={5} style={{ margin: '0 0 8px', color: '#262626' }}>
                  {f.title}
                </Title>
                <Paragraph style={{ margin: 0, color: '#595959', lineHeight: 1.7 }}>
                  {f.description}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* CTA Section */}
      <div style={{ background: '#001529', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, background: 'rgba(24,144,255,0.08)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 250, height: 250, background: 'rgba(114,46,209,0.08)', borderRadius: '50%' }} />

        <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <Title level={2} style={{ color: '#fff', marginBottom: 16, fontSize: 32 }}>
            Ready to Take Control?
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, marginBottom: 32 }}>
            Sign in to access the full admin portal and start managing your platform.
          </Paragraph>
          <Flex justify="center" gap={16} wrap="wrap" style={{ marginBottom: 36 }}>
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
            style={{ height: 52, padding: '0 44px', fontSize: 16, fontWeight: 600, borderRadius: 12 }}
          >
            Sign In to Admin Portal
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: '#000c17', padding: '24px', textAlign: 'center' }}>
        <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
          © {new Date().getFullYear()} Admin Portal. Enterprise Multi-Tenant Management Platform.
        </Text>
      </div>
    </div>
  );
}

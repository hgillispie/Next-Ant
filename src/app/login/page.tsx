"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Flex,
  Form,
  Input,
  Typography,
} from 'antd';
import {
  MailOutlined,
  LockOutlined,
  RocketOutlined,
  CheckCircleFilled,
  ShopOutlined,
  TeamOutlined,
  SafetyOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const securityFeatures = [
  { icon: <ShopOutlined />, label: 'Multi-tenant isolation with complete data separation', color: '#1890ff' },
  { icon: <TeamOutlined />, label: 'Role-based access control for every user', color: '#52c41a' },
  { icon: <SafetyOutlined />, label: 'Two-factor authentication support', color: '#722ed1' },
  { icon: <FileTextOutlined />, label: 'Full audit trail of all administrative actions', color: '#fa8c16' },
  { icon: <ThunderboltOutlined />, label: 'Real-time monitoring and instant alerts', color: '#eb2f96' },
];

export default function LoginPage() {
  const router = useRouter();
  const [form] = Form.useForm();

  const handleLogin = () => {
    router.push('/admin');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left column - Login form */}
      <div
        style={{
          flex: '0 0 500px',
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px 52px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle background decoration */}
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, background: 'rgba(24,144,255,0.03)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, background: 'rgba(114,46,209,0.03)', borderRadius: '50%' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <Flex align="center" gap={12} style={{ marginBottom: 48 }} className="animate-fade-in-up">
            <div
              className="animate-float"
              style={{
                width: 44,
                height: 44,
                background: 'linear-gradient(135deg, #1890ff, #722ed1)',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(24,144,255,0.3)',
              }}
            >
              <RocketOutlined style={{ color: '#fff', fontSize: 22 }} />
            </div>
            <div>
              <Text strong style={{ fontSize: 17, color: '#262626', display: 'block', lineHeight: 1.2 }}>
                Admin Portal
              </Text>
              <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Multi-Tenant Management</Text>
            </div>
          </Flex>

          <div className="animate-fade-in-up delay-100">
            <Title level={2} style={{ margin: '0 0 8px', color: '#262626' }}>
              Welcome back
            </Title>
            <Paragraph style={{ color: '#8c8c8c', marginBottom: 32 }}>
              Sign in to your admin account to continue
            </Paragraph>
          </div>

          <div className="animate-fade-in-up delay-200">
            <Alert
              type="info"
              showIcon
              title="Demo Credentials"
              description={
                <div>
                  <Text style={{ fontSize: 13 }}>
                    Email: <strong>alex.johnson@platform.com</strong>
                  </Text>
                  <br />
                  <Text style={{ fontSize: 13 }}>
                    Password: <strong>any password</strong>
                  </Text>
                </div>
              }
              style={{ marginBottom: 24, borderRadius: 10 }}
            />
          </div>

          <div className="animate-fade-in-up delay-300">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleLogin}
              initialValues={{ email: 'alex.johnson@platform.com', remember: true }}
              size="large"
            >
              <Form.Item
                label="Email Address"
                name="email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="you@company.com"
                  style={{ borderRadius: 10, height: 48 }}
                />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
                  placeholder="Enter your password"
                  style={{ borderRadius: 10, height: 48 }}
                />
              </Form.Item>

              <Form.Item>
                <Flex justify="space-between" align="center">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Remember me</Checkbox>
                  </Form.Item>
                  <Button type="link" style={{ padding: 0 }}>
                    Forgot password?
                  </Button>
                </Flex>
              </Form.Item>

              <Form.Item style={{ marginBottom: 16 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  size="large"
                  icon={<ArrowRightOutlined />}
                  style={{
                    height: 52,
                    fontSize: 16,
                    fontWeight: 600,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #1890ff, #722ed1)',
                    border: 'none',
                    boxShadow: '0 4px 16px rgba(24,144,255,0.3)',
                  }}
                >
                  Sign In
                </Button>
              </Form.Item>
            </Form>
          </div>

          <Text className="animate-fade-in-up delay-400" style={{ color: '#8c8c8c', fontSize: 13, textAlign: 'center', display: 'block' }}>
            Need access?{' '}
            <Button type="link" style={{ padding: 0, fontSize: 13 }}>
              Contact your administrator
            </Button>
          </Text>
        </div>
      </div>

      {/* Right column - Branded content */}
      <div
        className="hero-gradient"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px 64px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decorative elements */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 350, height: 350, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -120, left: -80, width: 300, height: 300, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '50%', right: '20%', width: 150, height: 150, background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 520 }}>
          <Title level={2} className="animate-fade-in-up" style={{ color: '#fff', marginBottom: 16, fontSize: 32, lineHeight: 1.3 }}>
            Enterprise-grade admin management for modern SaaS platforms
          </Title>
          <Paragraph className="animate-fade-in-up delay-100" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 48, lineHeight: 1.7 }}>
            Control every aspect of your multi-tenant platform from a single,
            secure admin interface designed for scale.
          </Paragraph>

          <Flex vertical gap={20}>
            {securityFeatures.map((feature, idx) => (
              <Flex
                key={feature.label}
                align="center"
                gap={14}
                className={`animate-fade-in-up delay-${(idx + 2) * 100}`}
              >
                <div
                  className="stat-icon-wrap"
                  style={{
                    width: 40,
                    height: 40,
                    background: 'rgba(255,255,255,0.12)',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#fff',
                    fontSize: 16,
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {feature.icon}
                </div>
                <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, lineHeight: 1.5 }}>
                  {feature.label}
                </Text>
              </Flex>
            ))}
          </Flex>

          <Card
            className="animate-fade-in-up delay-500"
            style={{
              marginTop: 48,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(12px)',
              borderRadius: 14,
            }}
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Flex align="center" gap={12}>
              <CheckCircleFilled style={{ color: '#52c41a', fontSize: 22 }} />
              <div>
                <Text strong style={{ color: '#fff', display: 'block' }}>
                  SOC 2 Type II Compliant
                </Text>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
                  Your data is protected with enterprise-grade security standards
                </Text>
              </div>
            </Flex>
          </Card>
        </div>
      </div>
    </div>
  );
}

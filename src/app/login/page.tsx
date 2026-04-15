"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Row,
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
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const securityFeatures = [
  { icon: <ShopOutlined />, label: 'Multi-tenant isolation with complete data separation' },
  { icon: <TeamOutlined />, label: 'Role-based access control for every user' },
  { icon: <SafetyOutlined />, label: 'Two-factor authentication support' },
  { icon: <FileTextOutlined />, label: 'Full audit trail of all administrative actions' },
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
          flex: '0 0 480px',
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px 48px',
        }}
      >
        {/* Logo */}
        <Flex align="center" gap={10} style={{ marginBottom: 48 }}>
          <div
            style={{
              width: 40,
              height: 40,
              background: 'linear-gradient(135deg, #1890ff, #722ed1)',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RocketOutlined style={{ color: '#fff', fontSize: 20 }} />
          </div>
          <div>
            <Text strong style={{ fontSize: 16, color: '#262626', display: 'block', lineHeight: 1.2 }}>
              Admin Portal
            </Text>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Multi-Tenant Management</Text>
          </div>
        </Flex>

        <Title level={2} style={{ margin: '0 0 8px', color: '#262626' }}>
          Welcome back
        </Title>
        <Paragraph style={{ color: '#8c8c8c', marginBottom: 32 }}>
          Sign in to your admin account to continue
        </Paragraph>

        <Alert
          type="info"
          showIcon
          message="Demo Credentials"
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
          style={{ marginBottom: 24 }}
        />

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

          <Form.Item style={{ marginBottom: 12 }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              style={{ height: 48, fontSize: 16, fontWeight: 600 }}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <Text style={{ color: '#8c8c8c', fontSize: 13, textAlign: 'center' }}>
          Need access?{' '}
          <Button type="link" style={{ padding: 0, fontSize: 13 }}>
            Contact your administrator
          </Button>
        </Text>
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
        {/* Background decorative circles */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 300,
            height: 300,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -100,
            left: -60,
            width: 250,
            height: 250,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <Title level={2} style={{ color: '#fff', marginBottom: 16 }}>
            Enterprise-grade admin management for modern SaaS platforms
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 48 }}>
            Control every aspect of your multi-tenant platform from a single,
            secure admin interface designed for scale.
          </Paragraph>

          <Flex vertical gap={20}>
            {securityFeatures.map((feature) => (
              <Flex key={feature.label} align="flex-start" gap={14}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#fff',
                    fontSize: 16,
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
            style={{
              marginTop: 48,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
            }}
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Flex align="center" gap={12}>
              <CheckCircleFilled style={{ color: '#52c41a', fontSize: 20 }} />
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

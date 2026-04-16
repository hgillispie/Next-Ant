"use client";

import React, { useState } from 'react';
import {
  App,
  Button,
  Card,
  Col,
  Flex,
  Form,
  Input,
  Row,
  Switch,
  Tabs,
  Typography,
} from 'antd';
import { SaveOutlined, SettingOutlined, SafetyOutlined, BellOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

interface SecuritySetting {
  key: string;
  label: string;
  description: string;
  checked: boolean;
}

interface NotificationSetting {
  key: string;
  label: string;
  description: string;
  checked: boolean;
}

export default function SystemSettingsPage() {
  const { message } = App.useApp();
  const [generalForm] = Form.useForm();
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const [securitySettings, setSecuritySettings] = useState<SecuritySetting[]>([
    {
      key: '2fa',
      label: 'Two-Factor Authentication',
      description: 'Require 2FA for all admin and tenant admin accounts',
      checked: true,
    },
    {
      key: 'sessionTimeout',
      label: 'Session Timeout',
      description: 'Automatically log out inactive sessions after 30 minutes',
      checked: true,
    },
    {
      key: 'ipWhitelist',
      label: 'IP Whitelist',
      description: 'Restrict admin panel access to specific IP address ranges',
      checked: false,
    },
    {
      key: 'auditAll',
      label: 'Audit All Actions',
      description: 'Log every user action including read operations (increases storage)',
      checked: false,
    },
  ]);

  const [notificationSettings, setNotificationSettings] = useState<NotificationSetting[]>([
    {
      key: 'email',
      label: 'Email Notifications',
      description: 'Send email alerts for important platform events',
      checked: true,
    },
    {
      key: 'tenantCreated',
      label: 'Tenant Created',
      description: 'Notify when a new tenant organization is onboarded',
      checked: true,
    },
    {
      key: 'trialExpiring',
      label: 'Trial Expiring',
      description: 'Alert 7 days before a trial tenant expires',
      checked: true,
    },
    {
      key: 'userSuspended',
      label: 'User Suspended',
      description: 'Notify when a user account is suspended or deleted',
      checked: false,
    },
    {
      key: 'securityAlert',
      label: 'Security Alerts',
      description: 'Get notified of suspicious login attempts or policy violations',
      checked: true,
    },
  ]);

  const handleSaveGeneral = () => {
    generalForm.validateFields().then(() => {
      message.success('General settings saved successfully');
    });
  };

  const handleSaveSecurity = () => {
    message.success('Security settings saved');
  };

  const handleSaveNotifications = () => {
    message.success('Notification preferences saved');
  };

  const toggleSecurity = (key: string, val: boolean) => {
    setSecuritySettings((prev) =>
      prev.map((s) => (s.key === key ? { ...s, checked: val } : s))
    );
  };

  const toggleNotification = (key: string, val: boolean) => {
    setNotificationSettings((prev) =>
      prev.map((n) => (n.key === key ? { ...n, checked: val } : n))
    );
  };

  const tabItems = [
    {
      key: 'general',
      label: (
        <Flex align="center" gap={6}>
          <SettingOutlined />
          General
        </Flex>
      ),
      children: (
        <Flex vertical gap={24}>
          <Card
            title="Platform Configuration"
            extra={
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveGeneral}>
                Save Changes
              </Button>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <Form
              form={generalForm}
              layout="vertical"
              initialValues={{
                platformName: 'Admin Portal',
                supportEmail: 'support@adminportal.com',
              }}
            >
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Platform Name"
                    name="platformName"
                    rules={[{ required: true, message: 'Please enter platform name' }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    label="Support Email"
                    name="supportEmail"
                    rules={[{ required: true, type: 'email', message: 'Please enter valid email' }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Default Timezone" name="timezone">
                    <Input defaultValue="UTC" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Session Duration (minutes)" name="sessionDuration">
                    <Input type="number" defaultValue="30" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <div style={{ marginTop: 8, padding: '16px 0', borderTop: '1px solid #f0f0f0' }}>
              <Flex justify="space-between" align="center">
                <div>
                  <Text strong style={{ display: 'block' }}>Maintenance Mode</Text>
                  <Text style={{ fontSize: 13, color: '#8c8c8c' }}>
                    When enabled, only super admins can access the platform
                  </Text>
                </div>
                <Switch
                  checked={maintenanceMode}
                  onChange={setMaintenanceMode}
                  checkedChildren="ON"
                  unCheckedChildren="OFF"
                />
              </Flex>
            </div>
          </Card>

          <Card
            title="Branding"
            variant="borderless"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <Form layout="vertical">
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Company Name">
                    <Input placeholder="Your Company" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Primary Color">
                    <Input defaultValue="#1890ff" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </Flex>
      ),
    },
    {
      key: 'security',
      label: (
        <Flex align="center" gap={6}>
          <SafetyOutlined />
          Security
        </Flex>
      ),
      children: (
        <Card
          title="Security Settings"
          extra={
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveSecurity}>
              Save Changes
            </Button>
          }
          variant="borderless"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <Flex vertical gap={0}>
            {securitySettings.map((setting, idx) => (
              <div
                key={setting.key}
                style={{
                  padding: '20px 0',
                  borderBottom: idx < securitySettings.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}
              >
                <Flex justify="space-between" align="flex-start">
                  <div style={{ flex: 1, marginRight: 24 }}>
                    <Text strong style={{ display: 'block', marginBottom: 4 }}>
                      {setting.label}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#8c8c8c' }}>{setting.description}</Text>
                  </div>
                  <Switch
                    checked={setting.checked}
                    onChange={(val) => toggleSecurity(setting.key, val)}
                  />
                </Flex>
              </div>
            ))}
          </Flex>
        </Card>
      ),
    },
    {
      key: 'notifications',
      label: (
        <Flex align="center" gap={6}>
          <BellOutlined />
          Notifications
        </Flex>
      ),
      children: (
        <Card
          title="Notification Preferences"
          extra={
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveNotifications}>
              Save Changes
            </Button>
          }
          variant="borderless"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <Flex vertical gap={0}>
            {notificationSettings.map((setting, idx) => (
              <div
                key={setting.key}
                style={{
                  padding: '20px 0',
                  borderBottom: idx < notificationSettings.length - 1 ? '1px solid #f0f0f0' : 'none',
                }}
              >
                <Flex justify="space-between" align="flex-start">
                  <div style={{ flex: 1, marginRight: 24 }}>
                    <Text strong style={{ display: 'block', marginBottom: 4 }}>
                      {setting.label}
                    </Text>
                    <Text style={{ fontSize: 13, color: '#8c8c8c' }}>{setting.description}</Text>
                  </div>
                  <Switch
                    checked={setting.checked}
                    onChange={(val) => toggleNotification(setting.key, val)}
                  />
                </Flex>
              </div>
            ))}
          </Flex>
        </Card>
      ),
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>System Settings</Title>
          <Text style={{ color: '#8c8c8c' }}>Configure platform-wide settings and preferences</Text>
        </div>
        <Button
          type="primary"
          icon={<SaveOutlined />}
          onClick={handleSaveGeneral}
          style={{ flexShrink: 0 }}
        >
          Save All Changes
        </Button>
      </Flex>

      {/* Tabs */}
      <Tabs items={tabItems} defaultActiveKey="general" />
    </Flex>
  );
}

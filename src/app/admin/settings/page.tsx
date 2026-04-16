"use client";

import React, { useState } from 'react';
import {
  App,
  Badge,
  Button,
  Card,
  Col,
  ColorPicker,
  Divider,
  Flex,
  Form,
  Input,
  InputNumber,
  Progress,
  Row,
  Select,
  Slider,
  Space,
  Switch,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import {
  SaveOutlined,
  SettingOutlined,
  SafetyOutlined,
  BellOutlined,
  CloudOutlined,
  PaletteOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  GlobalOutlined,
  LockOutlined,
  MailOutlined,
  ApiOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

interface ToggleSetting {
  key: string;
  label: string;
  description: string;
  checked: boolean;
  icon: React.ReactNode;
  color: string;
}

export default function SystemSettingsPage() {
  const { message } = App.useApp();
  const [generalForm] = Form.useForm();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  const [securitySettings, setSecuritySettings] = useState<ToggleSetting[]>([
    { key: '2fa', label: 'Two-Factor Authentication', description: 'Require 2FA for all admin and tenant admin accounts', checked: true, icon: <LockOutlined />, color: '#1890ff' },
    { key: 'sessionTimeout', label: 'Session Timeout', description: 'Automatically log out inactive sessions after 30 minutes', checked: true, icon: <ThunderboltOutlined />, color: '#52c41a' },
    { key: 'ipWhitelist', label: 'IP Whitelist', description: 'Restrict admin panel access to specific IP address ranges', checked: false, icon: <GlobalOutlined />, color: '#722ed1' },
    { key: 'auditAll', label: 'Audit All Actions', description: 'Log every user action including read operations (increases storage)', checked: false, icon: <DatabaseOutlined />, color: '#fa8c16' },
    { key: 'bruteForce', label: 'Brute Force Protection', description: 'Lock accounts after 5 failed login attempts for 15 minutes', checked: true, icon: <SafetyOutlined />, color: '#eb2f96' },
  ]);

  const [notificationSettings, setNotificationSettings] = useState<ToggleSetting[]>([
    { key: 'email', label: 'Email Notifications', description: 'Send email alerts for important platform events', checked: true, icon: <MailOutlined />, color: '#1890ff' },
    { key: 'tenantCreated', label: 'Tenant Created', description: 'Notify when a new tenant organization is onboarded', checked: true, icon: <CheckCircleOutlined />, color: '#52c41a' },
    { key: 'trialExpiring', label: 'Trial Expiring', description: 'Alert 7 days before a trial tenant expires', checked: true, icon: <ExclamationCircleOutlined />, color: '#faad14' },
    { key: 'userSuspended', label: 'User Suspended', description: 'Notify when a user account is suspended or deleted', checked: false, icon: <ExclamationCircleOutlined />, color: '#ff4d4f' },
    { key: 'securityAlert', label: 'Security Alerts', description: 'Get notified of suspicious login attempts or policy violations', checked: true, icon: <SafetyOutlined />, color: '#722ed1' },
  ]);

  const handleSaveGeneral = () => {
    generalForm.validateFields().then(() => {
      message.success('General settings saved successfully');
    });
  };
  const handleSaveSecurity = () => message.success('Security settings saved');
  const handleSaveNotifications = () => message.success('Notification preferences saved');

  const toggleSecurity = (key: string, val: boolean) => {
    setSecuritySettings((prev) => prev.map((s) => (s.key === key ? { ...s, checked: val } : s)));
  };
  const toggleNotification = (key: string, val: boolean) => {
    setNotificationSettings((prev) => prev.map((n) => (n.key === key ? { ...n, checked: val } : n)));
  };

  const securityScore = securitySettings.filter((s) => s.checked).length;
  const totalSecuritySettings = securitySettings.length;
  const scorePercent = Math.round((securityScore / totalSecuritySettings) * 100);

  const renderToggleList = (
    items: ToggleSetting[],
    onToggle: (key: string, val: boolean) => void
  ) => (
    <Flex vertical gap={0}>
      {items.map((setting, idx) => (
        <div
          key={setting.key}
          className="animate-fade-in-up"
          style={{
            padding: '20px 24px',
            borderBottom: idx < items.length - 1 ? '1px solid #f5f5f5' : 'none',
            transition: 'background 0.2s ease',
            borderRadius: 8,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#fafafa')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          <Flex justify="space-between" align="center" gap={16}>
            <Flex align="center" gap={16} style={{ flex: 1, minWidth: 0 }}>
              <div
                className="stat-icon-wrap"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `${setting.color}10`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  color: setting.color,
                  flexShrink: 0,
                }}
              >
                {setting.icon}
              </div>
              <div style={{ minWidth: 0 }}>
                <Text strong style={{ display: 'block', marginBottom: 2 }}>{setting.label}</Text>
                <Text style={{ fontSize: 13, color: '#8c8c8c' }}>{setting.description}</Text>
              </div>
            </Flex>
            <Switch
              checked={setting.checked}
              onChange={(val) => onToggle(setting.key, val)}
              style={{ flexShrink: 0 }}
            />
          </Flex>
        </div>
      ))}
    </Flex>
  );

  const tabItems = [
    {
      key: 'general',
      label: (
        <Flex align="center" gap={8}>
          <SettingOutlined /> General
        </Flex>
      ),
      children: (
        <Flex vertical gap={24} className="animate-fade-in-up">
          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#e6f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SettingOutlined style={{ color: '#1890ff' }} />
                </div>
                Platform Configuration
              </Flex>
            }
            extra={
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveGeneral}>
                Save Changes
              </Button>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Form
              form={generalForm}
              layout="vertical"
              initialValues={{
                platformName: 'Admin Portal',
                supportEmail: 'support@adminportal.com',
                timezone: 'UTC',
                sessionDuration: 30,
                language: 'en',
                dateFormat: 'YYYY-MM-DD',
              }}
            >
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Platform Name" name="platformName" rules={[{ required: true, message: 'Required' }]}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Support Email" name="supportEmail" rules={[{ required: true, type: 'email', message: 'Valid email required' }]}>
                    <Input prefix={<MailOutlined style={{ color: '#bfbfbf' }} />} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Default Timezone" name="timezone">
                    <Select options={[
                      { value: 'UTC', label: 'UTC' },
                      { value: 'America/New_York', label: 'Eastern Time (ET)' },
                      { value: 'America/Chicago', label: 'Central Time (CT)' },
                      { value: 'America/Denver', label: 'Mountain Time (MT)' },
                      { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
                      { value: 'Europe/London', label: 'London (GMT)' },
                      { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Session Duration (minutes)" name="sessionDuration">
                    <InputNumber min={5} max={480} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Default Language" name="language">
                    <Select options={[
                      { value: 'en', label: 'English' },
                      { value: 'es', label: 'Spanish' },
                      { value: 'fr', label: 'French' },
                      { value: 'de', label: 'German' },
                      { value: 'ja', label: 'Japanese' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Date Format" name="dateFormat">
                    <Select options={[
                      { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                      { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                      { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                    ]} />
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <Divider style={{ margin: '8px 0 16px' }} />

            <Flex justify="space-between" align="center">
              <Flex align="center" gap={12}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: maintenanceMode ? '#fff2e8' : '#f6ffed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {maintenanceMode
                    ? <ExclamationCircleOutlined style={{ fontSize: 18, color: '#fa8c16' }} />
                    : <CheckCircleOutlined style={{ fontSize: 18, color: '#52c41a' }} />
                  }
                </div>
                <div>
                  <Text strong style={{ display: 'block' }}>Maintenance Mode</Text>
                  <Text style={{ fontSize: 13, color: '#8c8c8c' }}>Only super admins can access the platform</Text>
                </div>
              </Flex>
              <Switch checked={maintenanceMode} onChange={setMaintenanceMode} checkedChildren="ON" unCheckedChildren="OFF" />
            </Flex>
          </Card>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#f9f0ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PaletteOutlined style={{ color: '#722ed1' }} />
                </div>
                Branding &amp; Appearance
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Form layout="vertical">
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Company Name">
                    <Input placeholder="Your Company" defaultValue="Acme Corp" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Primary Brand Color">
                    <ColorPicker defaultValue="#1890ff" showText />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Logo URL">
                    <Input placeholder="https://example.com/logo.png" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Favicon URL">
                    <Input placeholder="https://example.com/favicon.ico" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#e6fffb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ApiOutlined style={{ color: '#08979c' }} />
                </div>
                API &amp; Integrations
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Row gutter={[24, 16]}>
              {[
                { name: 'REST API', status: 'active', version: 'v2.1', color: '#52c41a' },
                { name: 'Webhook Events', status: 'active', version: '3 endpoints', color: '#52c41a' },
                { name: 'SSO / SAML', status: 'configured', version: 'Okta', color: '#1890ff' },
                { name: 'SMTP Email', status: 'active', version: 'SendGrid', color: '#52c41a' },
              ].map((api) => (
                <Col xs={24} sm={12} key={api.name}>
                  <Card
                    size="small"
                    style={{ borderRadius: 10, border: '1px solid #f0f0f0' }}
                    styles={{ body: { padding: '16px 20px' } }}
                  >
                    <Flex justify="space-between" align="center">
                      <div>
                        <Text strong>{api.name}</Text>
                        <br />
                        <Text style={{ fontSize: 12, color: '#8c8c8c' }}>{api.version}</Text>
                      </div>
                      <Badge status={api.status === 'active' ? 'success' : 'processing'} text={<Text style={{ fontSize: 12, color: api.color }}>{api.status}</Text>} />
                    </Flex>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Flex>
      ),
    },
    {
      key: 'security',
      label: (
        <Flex align="center" gap={8}>
          <SafetyOutlined /> Security
        </Flex>
      ),
      children: (
        <Flex vertical gap={24} className="animate-fade-in-up">
          <Card
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12, background: 'linear-gradient(135deg, #f0f5ff 0%, #e6f7ff 100%)' }}
            styles={{ body: { padding: 24 } }}
          >
            <Flex align="center" gap={24} wrap="wrap">
              <Progress type="circle" percent={scorePercent} size={80} strokeColor={scorePercent >= 80 ? '#52c41a' : scorePercent >= 60 ? '#faad14' : '#ff4d4f'} />
              <div>
                <Title level={4} style={{ margin: 0 }}>Security Score: {scorePercent}%</Title>
                <Text style={{ color: '#595959' }}>{securityScore} of {totalSecuritySettings} security controls enabled</Text>
                <br />
                <Tag color={scorePercent >= 80 ? 'success' : scorePercent >= 60 ? 'warning' : 'error'} style={{ marginTop: 8 }}>
                  {scorePercent >= 80 ? 'Excellent' : scorePercent >= 60 ? 'Good' : 'Needs Improvement'}
                </Tag>
              </div>
            </Flex>
          </Card>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#fff0f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SafetyOutlined style={{ color: '#eb2f96' }} />
                </div>
                Security Controls
              </Flex>
            }
            extra={<Button type="primary" icon={<SaveOutlined />} onClick={handleSaveSecurity}>Save Changes</Button>}
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
            styles={{ body: { padding: 0 } }}
          >
            {renderToggleList(securitySettings, toggleSecurity)}
          </Card>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#e6f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LockOutlined style={{ color: '#1890ff' }} />
                </div>
                Password Policy
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Form layout="vertical">
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Minimum Password Length">
                    <Slider min={6} max={32} defaultValue={12} marks={{ 6: '6', 12: '12', 20: '20', 32: '32' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Password Expiry (days)">
                    <InputNumber min={0} max={365} defaultValue={90} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24}>
                  <Flex gap={8} wrap="wrap">
                    <Tag color="blue">Uppercase required</Tag>
                    <Tag color="blue">Lowercase required</Tag>
                    <Tag color="blue">Number required</Tag>
                    <Tag color="blue">Special character required</Tag>
                  </Flex>
                </Col>
              </Row>
            </Form>
          </Card>
        </Flex>
      ),
    },
    {
      key: 'notifications',
      label: (
        <Flex align="center" gap={8}>
          <BellOutlined /> Notifications
        </Flex>
      ),
      children: (
        <Flex vertical gap={24} className="animate-fade-in-up">
          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#e6f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BellOutlined style={{ color: '#1890ff' }} />
                </div>
                Notification Channels
              </Flex>
            }
            extra={<Button type="primary" icon={<SaveOutlined />} onClick={handleSaveNotifications}>Save Changes</Button>}
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
            styles={{ body: { padding: 0 } }}
          >
            {renderToggleList(notificationSettings, toggleNotification)}
          </Card>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#fff7e6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MailOutlined style={{ color: '#fa8c16' }} />
                </div>
                Email Configuration
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Form layout="vertical">
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="SMTP Host">
                    <Input defaultValue="smtp.sendgrid.net" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="SMTP Port">
                    <InputNumber defaultValue={587} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="From Address">
                    <Input defaultValue="noreply@adminportal.com" prefix={<MailOutlined style={{ color: '#bfbfbf' }} />} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Reply-To Address">
                    <Input defaultValue="support@adminportal.com" prefix={<MailOutlined style={{ color: '#bfbfbf' }} />} />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </Flex>
      ),
    },
    {
      key: 'storage',
      label: (
        <Flex align="center" gap={8}>
          <CloudOutlined /> Storage &amp; Data
        </Flex>
      ),
      children: (
        <Flex vertical gap={24} className="animate-fade-in-up">
          <Row gutter={[16, 16]}>
            {[
              { label: 'Database Storage', used: 2.4, total: 10, unit: 'GB', color: '#1890ff' },
              { label: 'File Storage', used: 5.7, total: 20, unit: 'GB', color: '#722ed1' },
              { label: 'Audit Log Storage', used: 1.2, total: 5, unit: 'GB', color: '#52c41a' },
              { label: 'Backup Storage', used: 8.1, total: 50, unit: 'GB', color: '#fa8c16' },
            ].map((storage) => (
              <Col xs={24} sm={12} key={storage.label}>
                <Card
                  className="stat-card"
                  variant="borderless"
                  style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
                >
                  <Flex justify="space-between" align="center" style={{ marginBottom: 12 }}>
                    <Text strong>{storage.label}</Text>
                    <Text style={{ fontSize: 13, color: '#8c8c8c' }}>
                      {storage.used} / {storage.total} {storage.unit}
                    </Text>
                  </Flex>
                  <Progress
                    percent={Math.round((storage.used / storage.total) * 100)}
                    strokeColor={storage.color}
                    showInfo={false}
                    size="small"
                  />
                </Card>
              </Col>
            ))}
          </Row>

          <Card
            title={
              <Flex align="center" gap={10}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#f6ffed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DatabaseOutlined style={{ color: '#52c41a' }} />
                </div>
                Data Retention
              </Flex>
            }
            variant="borderless"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderRadius: 12 }}
          >
            <Form layout="vertical">
              <Row gutter={24}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Audit Log Retention (days)">
                    <InputNumber min={30} max={730} defaultValue={365} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Backup Frequency">
                    <Select defaultValue="daily" options={[
                      { value: 'hourly', label: 'Every Hour' },
                      { value: 'daily', label: 'Daily' },
                      { value: 'weekly', label: 'Weekly' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Deleted Tenant Data Retention (days)">
                    <InputNumber min={7} max={90} defaultValue={30} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Auto-cleanup Inactive Sessions">
                    <Switch defaultChecked checkedChildren="Enabled" unCheckedChildren="Disabled" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </Flex>
      ),
    },
  ];

  return (
    <Flex vertical gap={24} className="page-enter">
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div style={{ minWidth: 0 }}>
          <Flex align="center" gap={12} style={{ marginBottom: 4 }}>
            <div
              className="animate-bounce-in"
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #1890ff, #722ed1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SettingOutlined style={{ color: '#fff', fontSize: 20 }} />
            </div>
            <Title level={3} style={{ margin: 0 }}>System Settings</Title>
          </Flex>
          <Text style={{ color: '#8c8c8c', marginLeft: 52 }}>Configure platform-wide settings, security, and preferences</Text>
        </div>
        <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveGeneral} style={{ flexShrink: 0 }}>
          Save All Changes
        </Button>
      </Flex>

      <Tabs
        items={tabItems}
        activeKey={activeTab}
        onChange={setActiveTab}
        size="large"
        style={{ marginTop: -8 }}
      />
    </Flex>
  );
}

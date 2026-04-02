"use client";

import React from "react";
import {
  Card,
  Tabs,
  Form,
  Input,
  Button,
  Switch,
  Select,
  Upload,
  Flex,
  Typography,
  Divider,
  Row,
  Col,
  Avatar,
  Radio,
  Slider,
  ColorPicker,
  message,
  theme,
} from "antd";
import {
  UserOutlined,
  BellOutlined,
  LockOutlined,
  SettingOutlined,
  UploadOutlined,
  SaveOutlined,
  BgColorsOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

/**
 * Settings Page
 * Builder LLM: This page demonstrates Tabs (tabPlacement="start" on desktop,
 * "top" on mobile via CSS), Forms (various input types), Switch toggles,
 * Upload, ColorPicker, Slider, Radio groups, and nested layouts.
 */

export default function SettingsPage() {
  const [messageApi, contextHolder] = message.useMessage();
  const { token } = theme.useToken();

  const handleSave = () => {
    messageApi.success("Settings saved successfully");
  };

  const tabItems = [
    {
      key: "profile",
      label: (
        <span>
          <UserOutlined /> Profile
        </span>
      ),
      children: (
        <Row gutter={[24, 24]}>
          <Col xs={24} md={16}>
            <Form layout="vertical" initialValues={{ name: "Jane Doe", email: "jane@example.com", role: "admin", bio: "Senior Managing Director specializing in M&A advisory and complex valuations." }}>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
                    <Input />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item label="Role" name="role">
                    <Select
                      options={[
                        { label: "Administrator", value: "admin" },
                        { label: "Manager", value: "manager" },
                        { label: "Analyst", value: "analyst" },
                        { label: "Viewer", value: "viewer" },
                      ]}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item label="Department" name="department">
                    <Select
                      placeholder="Select department"
                      options={[
                        { label: "M&A Advisory", value: "ma" },
                        { label: "Valuation", value: "valuation" },
                        { label: "Transaction Advisory", value: "transaction" },
                        { label: "Dispute Advisory", value: "dispute" },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item label="Bio" name="bio">
                <Input.TextArea rows={4} />
              </Form.Item>
              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                  Save Profile
                </Button>
              </Form.Item>
            </Form>
          </Col>
          <Col xs={24} md={8}>
            <Card>
              <div style={{ textAlign: "center" }}>
                <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: token.colorPrimary }} />
                <Title level={5} style={{ marginTop: 16 }}>
                  Jane Doe
                </Title>
                <Text type="secondary">Senior Managing Director</Text>
                <Divider />
                <Upload showUploadList={false}>
                  <Button icon={<UploadOutlined />}>Change Avatar</Button>
                </Upload>
              </div>
            </Card>
          </Col>
        </Row>
      ),
    },
    {
      key: "notifications",
      label: (
        <span>
          <BellOutlined /> Notifications
        </span>
      ),
      children: (
        <Form layout="vertical">
          <Title level={5}>Email Notifications</Title>
          <Flex vertical gap="middle" style={{ width: "100%", marginBottom: 24 }}>
            {[
              { label: "New engagement assigned", desc: "Get notified when you're assigned to a new engagement", default: true },
              { label: "Client updates", desc: "Receive updates about client activity and status changes", default: true },
              { label: "Report ready", desc: "Get notified when reports are generated and ready for review", default: true },
              { label: "Weekly digest", desc: "Receive a weekly summary of team activity", default: false },
              { label: "Marketing emails", desc: "Receive product updates and newsletters", default: false },
            ].map((item) => (
              <Card size="small" key={item.label}>
                <Flex justify="space-between" align="center" gap="middle">
                  <div style={{ minWidth: 0 }}>
                    <Text strong>{item.label}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 13 }}>
                      {item.desc}
                    </Text>
                  </div>
                  <Switch defaultChecked={item.default} />
                </Flex>
              </Card>
            ))}
          </Flex>

          <Title level={5}>Push Notifications</Title>
          <Radio.Group defaultValue="important">
            <Flex vertical gap="small">
              <Radio value="all">All notifications</Radio>
              <Radio value="important">Important only</Radio>
              <Radio value="none">None</Radio>
            </Flex>
          </Radio.Group>

          <Divider />
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
            Save Preferences
          </Button>
        </Form>
      ),
    },
    {
      key: "security",
      label: (
        <span>
          <LockOutlined /> Security
        </span>
      ),
      children: (
        <Form layout="vertical">
          <Title level={5}>Change Password</Title>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Current Password" name="currentPassword" rules={[{ required: true }]}>
                <Input.Password />
              </Form.Item>
              <Form.Item label="New Password" name="newPassword" rules={[{ required: true, min: 8 }]}>
                <Input.Password />
              </Form.Item>
              <Form.Item label="Confirm Password" name="confirmPassword" rules={[{ required: true }]}>
                <Input.Password />
              </Form.Item>
              <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
                Update Password
              </Button>
            </Col>
          </Row>

          <Divider />

          <Title level={5}>Two-Factor Authentication</Title>
          <Card size="small" style={{ maxWidth: 500 }}>
            <Flex justify="space-between" align="center" gap="middle">
              <div style={{ minWidth: 0 }}>
                <Text strong>Enable 2FA</Text>
                <br />
                <Text type="secondary">Add an extra layer of security to your account</Text>
              </div>
              <Switch />
            </Flex>
          </Card>

          <Divider />

          <Title level={5}>Active Sessions</Title>
          <Paragraph type="secondary">
            You are currently signed in on 2 devices. You can sign out of all other sessions below.
          </Paragraph>
          <Button danger>Sign Out All Other Sessions</Button>
        </Form>
      ),
    },
    {
      key: "appearance",
      label: (
        <span>
          <BgColorsOutlined /> Appearance
        </span>
      ),
      children: (
        <Form layout="vertical">
          <Title level={5}>Theme</Title>
          <Form.Item label="Color Mode">
            <Radio.Group defaultValue="light">
              <Radio.Button value="light">Light</Radio.Button>
              <Radio.Button value="dark">Dark</Radio.Button>
              <Radio.Button value="system">System</Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item label="Primary Color">
            <ColorPicker defaultValue="#1677ff" showText />
          </Form.Item>

          <Form.Item label="Font Size">
            <Slider defaultValue={14} min={12} max={20} marks={{ 12: "12px", 14: "14px", 16: "16px", 18: "18px", 20: "20px" }} style={{ maxWidth: 400 }} />
          </Form.Item>

          <Form.Item label="Border Radius">
            <Slider defaultValue={6} min={0} max={16} marks={{ 0: "0", 6: "6", 12: "12", 16: "16" }} style={{ maxWidth: 400 }} />
          </Form.Item>

          <Form.Item label="Compact Mode">
            <Switch />
          </Form.Item>

          <Divider />
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
            Save Appearance
          </Button>
        </Form>
      ),
    },
    {
      key: "general",
      label: (
        <span>
          <SettingOutlined /> General
        </span>
      ),
      children: (
        <Form layout="vertical">
          <Title level={5}>Application Settings</Title>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Language">
                <Select
                  defaultValue="en"
                  options={[
                    { label: "English", value: "en" },
                    { label: "Spanish", value: "es" },
                    { label: "French", value: "fr" },
                    { label: "German", value: "de" },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Timezone">
                <Select
                  defaultValue="america/chicago"
                  options={[
                    { label: "Eastern (ET)", value: "america/new_york" },
                    { label: "Central (CT)", value: "america/chicago" },
                    { label: "Mountain (MT)", value: "america/denver" },
                    { label: "Pacific (PT)", value: "america/los_angeles" },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Date Format">
                <Select
                  defaultValue="mm/dd/yyyy"
                  options={[
                    { label: "MM/DD/YYYY", value: "mm/dd/yyyy" },
                    { label: "DD/MM/YYYY", value: "dd/mm/yyyy" },
                    { label: "YYYY-MM-DD", value: "yyyy-mm-dd" },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Currency">
                <Select
                  defaultValue="usd"
                  options={[
                    { label: "USD ($)", value: "usd" },
                    { label: "EUR (\u20ac)", value: "eur" },
                    { label: "GBP (\u00a3)", value: "gbp" },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>

          <Divider />

          <Title level={5}>Data & Privacy</Title>
          <Flex vertical gap="middle" style={{ width: "100%", maxWidth: 500 }}>
            <Card size="small">
              <Flex justify="space-between" align="center" gap="middle">
                <div style={{ minWidth: 0 }}>
                  <Text strong>Analytics</Text>
                  <br />
                  <Text type="secondary">Help improve the platform with usage data</Text>
                </div>
                <Switch defaultChecked />
              </Flex>
            </Card>
            <Card size="small">
              <Flex justify="space-between" align="center" gap="middle">
                <div style={{ minWidth: 0 }}>
                  <Text strong>Auto-save drafts</Text>
                  <br />
                  <Text type="secondary">Automatically save report drafts every 5 minutes</Text>
                </div>
                <Switch defaultChecked />
              </Flex>
            </Card>
          </Flex>

          <Divider />
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
            Save Settings
          </Button>
        </Form>
      ),
    },
  ];

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      {contextHolder}
      <Title level={3} style={{ margin: 0 }}>
        Settings
      </Title>
      <Card>
        <Tabs items={tabItems} tabPlacement="start" style={{ minHeight: 500 }} />
      </Card>
    </Flex>
  );
}

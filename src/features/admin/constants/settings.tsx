import React from 'react';
import {
  LockOutlined,
  ThunderboltOutlined,
  GlobalOutlined,
  DatabaseOutlined,
  SafetyOutlined,
  MailOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import type { ToggleSetting } from '../components/ToggleList';

export const defaultSecuritySettings: ToggleSetting[] = [
  { key: '2fa', label: 'Two-Factor Authentication', description: 'Require 2FA for all admin and tenant admin accounts', checked: true, icon: <LockOutlined />, color: '#1890ff' },
  { key: 'sessionTimeout', label: 'Session Timeout', description: 'Automatically log out inactive sessions after 30 minutes', checked: true, icon: <ThunderboltOutlined />, color: '#52c41a' },
  { key: 'ipWhitelist', label: 'IP Whitelist', description: 'Restrict admin panel access to specific IP address ranges', checked: false, icon: <GlobalOutlined />, color: '#722ed1' },
  { key: 'auditAll', label: 'Audit All Actions', description: 'Log every user action including read operations (increases storage)', checked: false, icon: <DatabaseOutlined />, color: '#fa8c16' },
  { key: 'bruteForce', label: 'Brute Force Protection', description: 'Lock accounts after 5 failed login attempts for 15 minutes', checked: true, icon: <SafetyOutlined />, color: '#eb2f96' },
];

export const defaultNotificationSettings: ToggleSetting[] = [
  { key: 'email', label: 'Email Notifications', description: 'Send email alerts for important platform events', checked: true, icon: <MailOutlined />, color: '#1890ff' },
  { key: 'tenantCreated', label: 'Tenant Created', description: 'Notify when a new tenant organization is onboarded', checked: true, icon: <CheckCircleOutlined />, color: '#52c41a' },
  { key: 'trialExpiring', label: 'Trial Expiring', description: 'Alert 7 days before a trial tenant expires', checked: true, icon: <ExclamationCircleOutlined />, color: '#faad14' },
  { key: 'userSuspended', label: 'User Suspended', description: 'Notify when a user account is suspended or deleted', checked: false, icon: <ExclamationCircleOutlined />, color: '#ff4d4f' },
  { key: 'securityAlert', label: 'Security Alerts', description: 'Get notified of suspicious login attempts or policy violations', checked: true, icon: <SafetyOutlined />, color: '#722ed1' },
];

export const timezoneOptions = [
  { value: 'UTC', label: 'UTC' },
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'London (GMT)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
];

export const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ja', label: 'Japanese' },
];

export const dateFormatOptions = [
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
];

export const apiIntegrations = [
  { name: 'REST API', status: 'active', version: 'v2.1', color: '#52c41a' },
  { name: 'Webhook Events', status: 'active', version: '3 endpoints', color: '#52c41a' },
  { name: 'SSO / SAML', status: 'configured', version: 'Okta', color: '#1890ff' },
  { name: 'SMTP Email', status: 'active', version: 'SendGrid', color: '#52c41a' },
];

export const storageMetrics = [
  { label: 'Database Storage', used: 2.4, total: 10, unit: 'GB', color: '#1890ff' },
  { label: 'File Storage', used: 5.7, total: 20, unit: 'GB', color: '#722ed1' },
  { label: 'Audit Log Storage', used: 1.2, total: 5, unit: 'GB', color: '#52c41a' },
  { label: 'Backup Storage', used: 8.1, total: 50, unit: 'GB', color: '#fa8c16' },
];

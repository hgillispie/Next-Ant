"use client";

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  Avatar,
  Badge,
  Breadcrumb,
  Dropdown,
  Flex,
  Input,
  Layout,
  Menu,
  Typography,
  App,
} from 'antd';
import type { MenuProps } from 'antd';
import {
  DashboardOutlined,
  ShopOutlined,
  TeamOutlined,
  SafetyOutlined,
  LockOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SearchOutlined,
  GlobalOutlined,
  AppstoreAddOutlined,
} from '@ant-design/icons';
import { AppProvider } from '../../lib/AppContext';

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;

const sidebarMenuItems: MenuProps['items'] = [
  {
    key: '/admin',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'tenant-section',
    type: 'group',
    label: 'Organization',
    children: [
      { key: '/admin/tenants', icon: <ShopOutlined />, label: 'Tenants' },
      { key: '/admin/users', icon: <TeamOutlined />, label: 'Users' },
    ],
  },
  {
    key: 'access-section',
    type: 'group',
    label: 'Access Control',
    children: [
      { key: '/admin/roles', icon: <SafetyOutlined />, label: 'Roles' },
      { key: '/admin/permissions', icon: <LockOutlined />, label: 'Permissions' },
      { key: '/admin/applications', icon: <AppstoreOutlined />, label: 'Applications' },
    ],
  },
  {
    key: 'system-section',
    type: 'group',
    label: 'System',
    children: [
      { key: '/admin/audit-logs', icon: <FileTextOutlined />, label: 'Audit Logs' },
      { key: '/admin/settings', icon: <SettingOutlined />, label: 'Settings' },
    ],
  },
];

const appSwitcherItems: MenuProps['items'] = [
  { key: 'analytics', icon: <AppstoreOutlined style={{ color: '#1890ff' }} />, label: 'Analytics Hub' },
  { key: 'crm', icon: <AppstoreOutlined style={{ color: '#52c41a' }} />, label: 'CRM Suite' },
  { key: 'security', icon: <AppstoreOutlined style={{ color: '#722ed1' }} />, label: 'Security Ops' },
  { key: 'warehouse', icon: <AppstoreOutlined style={{ color: '#fa8c16' }} />, label: 'Data Warehouse' },
];

const userMenuItems: MenuProps['items'] = [
  { key: 'profile', icon: <UserOutlined />, label: 'My Profile' },
  { key: 'settings', icon: <SettingOutlined />, label: 'Preferences' },
  { type: 'divider' },
  { key: 'logout', icon: <LogoutOutlined />, label: 'Sign Out' },
];

const breadcrumbMap: Record<string, string> = {
  admin: 'Dashboard',
  tenants: 'Tenants',
  users: 'Users',
  roles: 'Roles',
  permissions: 'Permissions',
  applications: 'Applications',
  'audit-logs': 'Audit Logs',
  settings: 'Settings',
};

function getBreadcrumbs(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  return segments.map((seg, idx) => {
    const path = '/' + segments.slice(0, idx + 1).join('/');
    const label = breadcrumbMap[seg] || seg;
    return { title: label, href: idx < segments.length - 1 ? path : undefined };
  });
}

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { message } = App.useApp();

  const selectedKey = (() => {
    if (pathname === '/admin') return '/admin';
    return pathname.split('/').slice(0, 3).join('/');
  })();

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    router.push(key);
  };

  const handleUserMenu: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      message.success('Signed out successfully');
      router.push('/');
    } else if (key === 'settings') {
      router.push('/admin/settings');
    }
  };

  const breadcrumbs = getBreadcrumbs(pathname);
  const siderWidth = 220;
  const collapsedWidth = 80;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        width={siderWidth}
        collapsedWidth={collapsedWidth}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          boxShadow: '2px 0 8px rgba(0,0,0,0.15)',
        }}
      >
        {/* Logo */}
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            padding: collapsed ? 0 : '0 20px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            cursor: 'pointer',
            overflow: 'hidden',
            flexShrink: 0,
          }}
          onClick={() => router.push('/admin')}
        >
          <div
            style={{
              width: 32,
              height: 32,
              background: 'linear-gradient(135deg, #1890ff, #722ed1)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <GlobalOutlined style={{ color: '#fff', fontSize: 16 }} />
          </div>
          {!collapsed && (
            <div style={{ marginLeft: 10, overflow: 'hidden', minWidth: 0 }}>
              <Text
                strong
                style={{
                  color: '#fff',
                  fontSize: 14,
                  display: 'block',
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Admin Portal
              </Text>
              <Text
                style={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: 11,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: 'block',
                }}
              >
                Super Admin
              </Text>
            </div>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={sidebarMenuItems}
          onClick={handleMenuClick}
          inlineCollapsed={collapsed}
          style={{ borderRight: 0, marginTop: 8, overflow: 'hidden' }}
        />
      </Sider>

      {/* Main Area */}
      <Layout
        style={{
          marginLeft: collapsed ? collapsedWidth : siderWidth,
          transition: 'margin-left 0.2s',
          minWidth: 0,
        }}
      >
        {/* Header */}
        <Header
          style={{
            padding: '0 16px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 99,
            height: 64,
            overflow: 'hidden',
          }}
        >
          {/* Collapse toggle */}
          <div style={{ flexShrink: 0 }}>
            {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
              onClick: () => setCollapsed(!collapsed),
              style: { fontSize: 18, cursor: 'pointer', color: '#595959' },
            })}
          </div>

          {/* App Switcher */}
          <div style={{ flexShrink: 0 }}>
            <Dropdown
              menu={{ items: appSwitcherItems }}
              trigger={['click']}
              placement="bottomLeft"
            >
              <Flex
                align="center"
                gap={6}
                style={{
                  cursor: 'pointer',
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: '1px solid #f0f0f0',
                  whiteSpace: 'nowrap',
                }}
              >
                <AppstoreAddOutlined style={{ color: '#595959', fontSize: 14 }} />
                <Text style={{ fontSize: 13, color: '#595959' }}>Apps</Text>
              </Flex>
            </Dropdown>
          </div>

          {/* Search — grows to fill available space */}
          <div style={{ flex: 1, minWidth: 0, maxWidth: 360 }}>
            <Input
              prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Search tenants, users, roles..."
              style={{ width: '100%', borderRadius: 8 }}
              variant="filled"
            />
          </div>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Right actions */}
          <Flex align="center" gap={16} style={{ flexShrink: 0 }}>
            <Badge count={3} size="small">
              <BellOutlined style={{ fontSize: 18, cursor: 'pointer', color: '#595959' }} />
            </Badge>
            <Dropdown
              menu={{ items: userMenuItems, onClick: handleUserMenu }}
              placement="bottomRight"
            >
              <Flex align="center" gap={8} style={{ cursor: 'pointer' }}>
                <Avatar style={{ background: '#1890ff', flexShrink: 0 }}>AJ</Avatar>
                <Flex vertical style={{ lineHeight: 1.2 }}>
                  <Text strong style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Alex Johnson</Text>
                  <Text style={{ fontSize: 11, color: '#8c8c8c', whiteSpace: 'nowrap' }}>Super Admin</Text>
                </Flex>
              </Flex>
            </Dropdown>
          </Flex>
        </Header>

        {/* Content */}
        <Content
          style={{
            padding: '0 24px 24px',
            background: '#f5f5f5',
            minHeight: 'calc(100vh - 64px - 70px)',
            minWidth: 0,
            overflow: 'hidden',
          }}
        >
          {/* Breadcrumb */}
          <div style={{ padding: '16px 0 12px' }}>
            <Breadcrumb items={breadcrumbs} />
          </div>
          {children}
        </Content>

        {/* Footer */}
        <Footer
          style={{
            textAlign: 'center',
            background: '#f5f5f5',
            padding: '16px 24px',
            color: '#8c8c8c',
            fontSize: 13,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          Admin Portal ©{new Date().getFullYear()} — Enterprise Multi-Tenant Management
        </Footer>
      </Layout>
    </Layout>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AppProvider>
  );
}

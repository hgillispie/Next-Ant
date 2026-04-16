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
  Tooltip,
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
  ThunderboltOutlined,
  AppstoreAddOutlined,
} from '@ant-design/icons';
import { StoreProvider } from '@/providers/StoreProvider';
import { AppProvider } from '@/providers/AppContext';

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;

const sidebarMenuItems: MenuProps['items'] = [
  { key: '/admin', icon: <DashboardOutlined />, label: 'Dashboard' },
  { type: 'divider', style: { margin: '8px 16px', borderColor: 'rgba(255,255,255,0.06)' } },
  { key: '/admin/tenants', icon: <ShopOutlined />, label: 'Tenants' },
  { key: '/admin/users', icon: <TeamOutlined />, label: 'Users' },
  { type: 'divider', style: { margin: '8px 16px', borderColor: 'rgba(255,255,255,0.06)' } },
  { key: '/admin/roles', icon: <SafetyOutlined />, label: 'Roles' },
  { key: '/admin/permissions', icon: <LockOutlined />, label: 'Permissions' },
  { key: '/admin/applications', icon: <AppstoreOutlined />, label: 'Applications' },
  { type: 'divider', style: { margin: '8px 16px', borderColor: 'rgba(255,255,255,0.06)' } },
  { key: '/admin/audit-logs', icon: <FileTextOutlined />, label: 'Audit Logs' },
  { key: '/admin/settings', icon: <SettingOutlined />, label: 'Settings' },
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
  { key: 'logout', icon: <LogoutOutlined />, label: 'Sign Out', danger: true },
];

const breadcrumbMap: Record<string, string> = {
  admin: 'Home',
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

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => router.push(key);

  const handleUserMenu: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') { message.success('Signed out successfully'); router.push('/'); }
    else if (key === 'settings') router.push('/admin/settings');
  };

  const breadcrumbs = getBreadcrumbs(pathname);
  const siderW = 240;
  const collapsedW = 72;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* ── Sidebar ── */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        width={siderW}
        collapsedWidth={collapsedW}
        trigger={null}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          background: 'linear-gradient(180deg, #0a1628 0%, #001529 50%, #020d1a 100%)',
          borderRight: '1px solid rgba(255,255,255,0.04)',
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
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            cursor: 'pointer',
            overflow: 'hidden',
          }}
          onClick={() => router.push('/admin')}
        >
          <div
            className="animate-pulse-icon"
            style={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #1890ff, #722ed1)',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 2px 12px rgba(24,144,255,0.35)',
            }}
          >
            <ThunderboltOutlined style={{ color: '#fff', fontSize: 18 }} />
          </div>
          {!collapsed && (
            <div style={{ marginLeft: 12, overflow: 'hidden', minWidth: 0 }}>
              <Text strong style={{ color: '#fff', fontSize: 15, display: 'block', lineHeight: 1.2, whiteSpace: 'nowrap', letterSpacing: 0.5 }}>
                AdminHub
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, whiteSpace: 'nowrap', display: 'block' }}>
                Enterprise Platform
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
          style={{ borderRight: 0, marginTop: 8, background: 'transparent' }}
        />

        {/* Sidebar footer — collapse toggle */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '12px 0',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          onClick={() => setCollapsed(!collapsed)}
        >
          {React.createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
            style: { fontSize: 16, color: 'rgba(255,255,255,0.45)' },
          })}
        </div>
      </Sider>

      {/* ── Main Area ── */}
      <Layout style={{ marginLeft: collapsed ? collapsedW : siderW, transition: 'margin-left 0.3s cubic-bezier(0.2,0,0,1)', minWidth: 0 }}>
        {/* Header */}
        <Header
          style={{
            padding: '0 20px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            position: 'sticky',
            top: 0,
            zIndex: 99,
            height: 56,
            overflow: 'hidden',
          }}
        >
          {/* App Switcher */}
          <div style={{ flexShrink: 0 }}>
            <Dropdown menu={{ items: appSwitcherItems }} trigger={['click']} placement="bottomLeft">
              <Flex
                align="center"
                gap={6}
                style={{ cursor: 'pointer', padding: '5px 12px', borderRadius: 8, background: '#f5f5f5', transition: 'background 0.2s' }}
              >
                <AppstoreAddOutlined style={{ color: '#595959', fontSize: 14 }} />
                <Text style={{ fontSize: 13, color: '#595959' }}>Apps</Text>
              </Flex>
            </Dropdown>
          </div>

          {/* Search */}
          <div style={{ flex: 1, minWidth: 0, maxWidth: 400 }}>
            <Input
              prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Search anything..."
              style={{ width: '100%', borderRadius: 8 }}
              variant="filled"
            />
          </div>

          <div style={{ flex: 1 }} />

          {/* Right actions */}
          <Flex align="center" gap={12} style={{ flexShrink: 0 }}>
            <Tooltip title="Notifications">
              <Badge count={3} size="small" offset={[-2, 2]}>
                <BellOutlined style={{ fontSize: 18, cursor: 'pointer', color: '#595959', transition: 'color 0.2s' }} />
              </Badge>
            </Tooltip>
            <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenu }} placement="bottomRight">
              <Flex align="center" gap={8} style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 8, transition: 'background 0.2s' }}>
                <Avatar size={32} style={{ background: 'linear-gradient(135deg, #1890ff, #722ed1)', fontSize: 13, fontWeight: 600 }}>AJ</Avatar>
                <Flex vertical style={{ lineHeight: 1.2 }}>
                  <Text strong style={{ fontSize: 13, whiteSpace: 'nowrap' }}>Alex Johnson</Text>
                  <Text style={{ fontSize: 11, color: '#8c8c8c', whiteSpace: 'nowrap' }}>Super Admin</Text>
                </Flex>
              </Flex>
            </Dropdown>
          </Flex>
        </Header>

        {/* Content */}
        <Content style={{ padding: '0 24px 24px', background: '#f0f2f5', minHeight: 'calc(100vh - 56px - 52px)', minWidth: 0 }}>
          <div style={{ padding: '12px 0 8px' }}>
            <Breadcrumb items={breadcrumbs} />
          </div>
          <div className="page-enter">{children}</div>
        </Content>

        {/* Footer */}
        <Footer style={{ textAlign: 'center', background: '#f0f2f5', padding: '14px 24px', color: '#8c8c8c', fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          AdminHub ©{new Date().getFullYear()} — Enterprise Multi-Tenant Management Platform
        </Footer>
      </Layout>
    </Layout>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <AppProvider>
        <AdminLayoutInner>{children}</AdminLayoutInner>
      </AppProvider>
    </StoreProvider>
  );
}

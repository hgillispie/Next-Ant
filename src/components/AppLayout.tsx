"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Layout, Menu, Typography, Avatar, Dropdown, Space, theme } from "antd";
import {
  DashboardOutlined,
  BarChartOutlined,
  FileTextOutlined,
  TeamOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;

/**
 * AppLayout — shared shell with collapsible sidebar, header, and footer.
 * Builder LLM: This wraps every page. Add/remove menu items below to change navigation.
 */

const sidebarItems: MenuProps["items"] = [
  {
    key: "/",
    icon: <DashboardOutlined />,
    label: "Dashboard",
  },
  {
    key: "/analytics",
    icon: <BarChartOutlined />,
    label: "Analytics",
  },
  {
    key: "/reports",
    icon: <FileTextOutlined />,
    label: "Reports",
  },
  {
    key: "/clients",
    icon: <TeamOutlined />,
    label: "Clients",
  },
  {
    key: "/settings",
    icon: <SettingOutlined />,
    label: "Settings",
  },
];

const userMenuItems: MenuProps["items"] = [
  { key: "profile", icon: <UserOutlined />, label: "Profile" },
  { key: "help", icon: <QuestionCircleOutlined />, label: "Help & Support" },
  { type: "divider" },
  { key: "logout", icon: <LogoutOutlined />, label: "Sign Out" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { token } = theme.useToken();

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    router.push(key);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* ── Sidebar ── */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        style={{
          overflow: "auto",
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Text
            strong
            style={{
              color: "#fff",
              fontSize: collapsed ? 16 : 20,
              letterSpacing: collapsed ? 0 : 2,
              transition: "all 0.2s",
            }}
          >
            {collapsed ? "B" : "BUILDER"}
          </Text>
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={sidebarItems}
          onClick={handleMenuClick}
          style={{ borderRight: 0 }}
        />
      </Sider>

      {/* ── Main Area ── */}
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200,
          transition: "margin-left 0.2s",
        }}
      >
        {/* ── Header ── */}
        <Header
          style={{
            padding: "0 24px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            position: "sticky",
            top: 0,
            zIndex: 99,
          }}
        >
          <Space>
            {React.createElement(
              collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
              {
                onClick: () => setCollapsed(!collapsed),
                style: { fontSize: 18, cursor: "pointer" },
              }
            )}
            <Text strong style={{ fontSize: 16, marginLeft: 8 }}>
              Builder Demo
            </Text>
          </Space>

          <Space size="middle">
            <BellOutlined style={{ fontSize: 18, cursor: "pointer" }} />
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Avatar
                style={{ backgroundColor: token.colorPrimary, cursor: "pointer" }}
                icon={<UserOutlined />}
              />
            </Dropdown>
          </Space>
        </Header>

        {/* ── Content ── */}
        <Content style={{ margin: 24, minHeight: 360 }}>{children}</Content>

        {/* ── Footer ── */}
        <Footer style={{ textAlign: "center", color: token.colorTextSecondary }}>
          Builder Fusion ©{new Date().getFullYear()} — Powered by Ant
          Design &amp; Next.js
        </Footer>
      </Layout>
    </Layout>
  );
}

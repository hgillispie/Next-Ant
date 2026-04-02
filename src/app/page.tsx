"use client";

import React from "react";
import {
  Row,
  Col,
  Card,
  Statistic,
  Table,
  Tag,
  Typography,
  Progress,
  Flex,
  Timeline,
  Avatar,
  theme,
} from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  DollarOutlined,
  TeamOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  SyncOutlined,
} from "@ant-design/icons";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";

const { Title, Text } = Typography;

/**
 * Dashboard Page
 * Builder LLM: This page demonstrates Statistic cards, mini sparkline charts
 * (Recharts), Ant Table, Timeline, and Flex-based list working together.
 * All layouts use responsive Row/Col with xs/sm/md/lg breakpoints.
 */

// ── Sample Data ──
const sparkData = [
  { v: 30 }, { v: 45 }, { v: 35 }, { v: 50 }, { v: 49 },
  { v: 60 }, { v: 72 }, { v: 65 }, { v: 80 }, { v: 78 },
  { v: 90 }, { v: 95 },
];

const recentDeals = [
  { key: "1", client: "Acme Corp", type: "M&A Advisory", value: "$4.2M", status: "active", date: "2026-03-28" },
  { key: "2", client: "Globex Inc", type: "Valuation", value: "$1.8M", status: "completed", date: "2026-03-25" },
  { key: "3", client: "Initech LLC", type: "Transaction Advisory", value: "$6.5M", status: "active", date: "2026-03-22" },
  { key: "4", client: "Umbrella Co", type: "Dispute Advisory", value: "$3.1M", status: "pending", date: "2026-03-20" },
  { key: "5", client: "Wayne Enterprises", type: "M&A Advisory", value: "$12.0M", status: "active", date: "2026-03-18" },
];

const statusColors: Record<string, string> = {
  active: "blue",
  completed: "green",
  pending: "orange",
};

const columns = [
  { title: "Client", dataIndex: "client", key: "client" },
  { title: "Type", dataIndex: "type", key: "type", responsive: ["md" as const] },
  { title: "Value", dataIndex: "value", key: "value" },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: string) => (
      <Tag color={statusColors[status]}>{status.toUpperCase()}</Tag>
    ),
  },
  { title: "Date", dataIndex: "date", key: "date", responsive: ["lg" as const] },
];

const teamActivity = [
  { name: "Sarah Chen", action: "Completed valuation report for Globex Inc", avatar: "S" },
  { name: "James Miller", action: "Updated financial model — Acme Corp", avatar: "J" },
  { name: "Emily Park", action: "Submitted due diligence findings", avatar: "E" },
  { name: "David Kim", action: "Scheduled client review meeting", avatar: "D" },
];

function MiniChart({ color }: { color: string }) {
  return (
    <ResponsiveContainer width="100%" height={60}>
      <AreaChart data={sparkData}>
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <RechartsTooltip
          contentStyle={{ fontSize: 12 }}
          formatter={(value) => [`${value}`, ""]}
        />
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          fill={`url(#grad-${color})`}
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default function DashboardPage() {
  const { token } = theme.useToken();

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      <Title level={3} style={{ margin: 0 }}>
        Dashboard
      </Title>

      {/* ── Stat Cards ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Revenue"
              value={27.6}
              precision={1}
              prefix={<DollarOutlined />}
              suffix="M"
              styles={{ content: { color: token.colorSuccess } }}
            />
            <MiniChart color={token.colorSuccess} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Active Engagements"
              value={42}
              prefix={<FileTextOutlined />}
              styles={{ content: { color: token.colorPrimary } }}
            />
            <MiniChart color={token.colorPrimary} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Client Growth"
              value={18.2}
              precision={1}
              prefix={<ArrowUpOutlined />}
              suffix="%"
              styles={{ content: { color: token.colorSuccess } }}
            />
            <MiniChart color="#52c41a" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Team Members"
              value={128}
              prefix={<TeamOutlined />}
            />
            <MiniChart color={token.colorWarning} />
          </Card>
        </Col>
      </Row>

      {/* ── Recent Deals Table ── */}
      <Card title="Recent Engagements">
        <Table
          columns={columns}
          dataSource={recentDeals}
          pagination={false}
          size="middle"
          scroll={{ x: 500 }}
        />
      </Card>

      {/* ── Bottom Row: Timeline + Team Activity ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Milestones">
            <Timeline
              items={[
                {
                  icon: <CheckCircleOutlined style={{ color: token.colorSuccess }} />,
                  content: "Q1 revenue target exceeded by 12%",
                },
                {
                  icon: <SyncOutlined spin style={{ color: token.colorPrimary }} />,
                  content: "New valuation platform rollout — in progress",
                },
                {
                  icon: <ClockCircleOutlined style={{ color: token.colorWarning }} />,
                  content: "Annual compliance review — scheduled Apr 15",
                },
                {
                  content: "Company Leadership Summit — May 2026",
                },
              ]}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Team Activity">
            <Flex vertical gap="middle">
              {teamActivity.map((item) => (
                <Flex key={item.name} align="center" gap="middle">
                  <Avatar style={{ backgroundColor: token.colorPrimary, flexShrink: 0 }}>
                    {item.avatar}
                  </Avatar>
                  <div style={{ minWidth: 0 }}>
                    <Text strong>{item.name}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 13 }}>{item.action}</Text>
                  </div>
                </Flex>
              ))}
            </Flex>
          </Card>
        </Col>
      </Row>
    </Flex>
  );
}

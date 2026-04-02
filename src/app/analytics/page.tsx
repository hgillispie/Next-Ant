"use client";

import React from "react";
import { Row, Col, Card, Typography, Flex, Segmented, theme } from "antd";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const { Title, Text } = Typography;

/**
 * Analytics Page
 * Builder LLM: This page demonstrates Recharts (Line, Bar, Pie, Area) inside
 * Ant Design Card components with responsive grid layout.
 * All chart containers use ResponsiveContainer for fluid sizing.
 */

// ── Sample Data ──
const revenueData = [
  { month: "Jan", revenue: 4200, expenses: 2400, profit: 1800 },
  { month: "Feb", revenue: 3800, expenses: 2200, profit: 1600 },
  { month: "Mar", revenue: 5100, expenses: 2800, profit: 2300 },
  { month: "Apr", revenue: 4700, expenses: 2600, profit: 2100 },
  { month: "May", revenue: 5300, expenses: 2900, profit: 2400 },
  { month: "Jun", revenue: 6200, expenses: 3100, profit: 3100 },
  { month: "Jul", revenue: 5800, expenses: 3000, profit: 2800 },
  { month: "Aug", revenue: 6500, expenses: 3200, profit: 3300 },
  { month: "Sep", revenue: 7100, expenses: 3400, profit: 3700 },
  { month: "Oct", revenue: 6800, expenses: 3300, profit: 3500 },
  { month: "Nov", revenue: 7400, expenses: 3500, profit: 3900 },
  { month: "Dec", revenue: 8200, expenses: 3800, profit: 4400 },
];

const serviceBreakdown = [
  { name: "M&A Advisory", value: 35 },
  { name: "Valuation", value: 25 },
  { name: "Transaction Advisory", value: 20 },
  { name: "Dispute Advisory", value: 12 },
  { name: "Other", value: 8 },
];

const clientGrowth = [
  { quarter: "Q1 '25", newClients: 18, retained: 45 },
  { quarter: "Q2 '25", newClients: 22, retained: 52 },
  { quarter: "Q3 '25", newClients: 15, retained: 58 },
  { quarter: "Q4 '25", newClients: 28, retained: 64 },
  { quarter: "Q1 '26", newClients: 32, retained: 72 },
];

const weeklyHours = [
  { day: "Mon", hours: 340 },
  { day: "Tue", hours: 420 },
  { day: "Wed", hours: 390 },
  { day: "Thu", hours: 460 },
  { day: "Fri", hours: 380 },
];

const COLORS = ["#1677ff", "#52c41a", "#faad14", "#ff4d4f", "#722ed1"];

export default function AnalyticsPage() {
  const { token } = theme.useToken();

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      <Flex justify="space-between" align="center" wrap="wrap" gap="small">
        <Title level={3} style={{ margin: 0 }}>
          Analytics
        </Title>
        <Segmented options={["Monthly", "Quarterly", "Yearly"]} />
      </Flex>

      {/* ── Row 1: Line Chart + Pie Chart ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Revenue, Expenses & Profit" extra={<Text type="secondary">FY 2026</Text>}>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, ""]} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke={token.colorPrimary} strokeWidth={2} />
                <Line type="monotone" dataKey="expenses" stroke={token.colorError} strokeWidth={2} />
                <Line type="monotone" dataKey="profit" stroke={token.colorSuccess} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Service Breakdown">
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={serviceBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {serviceBreakdown.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* ── Row 2: Area Chart + Bar Chart ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Client Growth">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={clientGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="retained"
                  stackId="1"
                  stroke={token.colorPrimary}
                  fill={token.colorPrimary}
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="newClients"
                  stackId="1"
                  stroke={token.colorSuccess}
                  fill={token.colorSuccess}
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Weekly Billable Hours">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill={token.colorPrimary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </Flex>
  );
}

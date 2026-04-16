"use client";

import React, { useMemo } from "react";
import { Row, Col, Card, Typography, Flex, Segmented, theme } from "antd";
import dynamic from "next/dynamic";

const ApexChart = dynamic(() => import("@/components/ApexChart"), { ssr: false });

const { Title, Text } = Typography;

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

  const revenueChartOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: "line",
      toolbar: { show: false },
      fontFamily: "inherit",
      animations: { enabled: true, easing: "easeinout", speed: 800 },
    },
    stroke: { curve: "smooth", width: 2 },
    colors: [token.colorPrimary, token.colorError, token.colorSuccess],
    xaxis: {
      categories: revenueData.map((d) => d.month),
      labels: { style: { colors: "#8c8c8c", fontSize: "12px" } },
    },
    yaxis: {
      labels: {
        style: { colors: "#8c8c8c", fontSize: "12px" },
        formatter: (v: number) => `$${v / 1000}k`,
      },
    },
    grid: { borderColor: "#f0f0f0", strokeDashArray: 3 },
    tooltip: {
      theme: "light",
      y: { formatter: (v: number) => `$${v.toLocaleString()}` },
    },
    dataLabels: { enabled: false },
    legend: { position: "top" },
  }), [token]);

  const revenueSeries = [
    { name: "Revenue", data: revenueData.map((d) => d.revenue) },
    { name: "Expenses", data: revenueData.map((d) => d.expenses) },
    { name: "Profit", data: revenueData.map((d) => d.profit) },
  ];

  const pieChartOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: "donut",
      fontFamily: "inherit",
    },
    labels: serviceBreakdown.map((d) => d.name),
    colors: COLORS,
    legend: { position: "bottom", fontSize: "12px" },
    dataLabels: {
      enabled: true,
      formatter: (_val: string | number | number[], opts?: { seriesIndex: number }) => {
        return `${serviceBreakdown[opts?.seriesIndex ?? 0].value}%`;
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "55%",
        },
      },
    },
    tooltip: {
      y: { formatter: (v: number) => `${v}%` },
    },
  }), []);

  const pieSeries = serviceBreakdown.map((d) => d.value);

  const clientGrowthOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: "area",
      toolbar: { show: false },
      fontFamily: "inherit",
      stacked: true,
      animations: { enabled: true, easing: "easeinout", speed: 800 },
    },
    stroke: { curve: "smooth", width: 2 },
    colors: [token.colorPrimary, token.colorSuccess],
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.05, stops: [0, 90, 100] },
    },
    xaxis: {
      categories: clientGrowth.map((d) => d.quarter),
      labels: { style: { colors: "#8c8c8c", fontSize: "12px" } },
    },
    yaxis: {
      labels: { style: { colors: "#8c8c8c", fontSize: "12px" } },
    },
    grid: { borderColor: "#f0f0f0", strokeDashArray: 3 },
    tooltip: { theme: "light" },
    dataLabels: { enabled: false },
    legend: { position: "top" },
  }), [token]);

  const clientGrowthSeries = [
    { name: "Retained", data: clientGrowth.map((d) => d.retained) },
    { name: "New Clients", data: clientGrowth.map((d) => d.newClients) },
  ];

  const barChartOptions: ApexCharts.ApexOptions = useMemo(() => ({
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
      animations: { enabled: true, easing: "easeinout", speed: 800 },
    },
    colors: [token.colorPrimary],
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: "50%",
      },
    },
    xaxis: {
      categories: weeklyHours.map((d) => d.day),
      labels: { style: { colors: "#8c8c8c", fontSize: "12px" } },
    },
    yaxis: {
      labels: { style: { colors: "#8c8c8c", fontSize: "12px" } },
    },
    grid: { borderColor: "#f0f0f0", strokeDashArray: 3 },
    tooltip: { theme: "light" },
    dataLabels: { enabled: false },
  }), [token]);

  const barSeries = [
    { name: "Hours", data: weeklyHours.map((d) => d.hours) },
  ];

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      <Flex justify="space-between" align="center" wrap="wrap" gap="small">
        <Title level={3} style={{ margin: 0 }}>
          Analytics
        </Title>
        <Segmented options={["Monthly", "Quarterly", "Yearly"]} />
      </Flex>

      {/* ── Row 1: Line Chart + Donut Chart ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Revenue, Expenses & Profit" extra={<Text type="secondary">FY 2026</Text>}>
            <ApexChart options={revenueChartOptions} series={revenueSeries} type="line" height={350} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Service Breakdown">
            <ApexChart options={pieChartOptions} series={pieSeries} type="donut" height={350} />
          </Card>
        </Col>
      </Row>

      {/* ── Row 2: Area Chart + Bar Chart ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="Client Growth">
            <ApexChart options={clientGrowthOptions} series={clientGrowthSeries} type="area" height={300} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Weekly Billable Hours">
            <ApexChart options={barChartOptions} series={barSeries} type="bar" height={300} />
          </Card>
        </Col>
      </Row>
    </Flex>
  );
}

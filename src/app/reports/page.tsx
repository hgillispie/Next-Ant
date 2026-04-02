"use client";

import React, { useState } from "react";
import {
  Card,
  Typography,
  Flex,
  Row,
  Col,
  Tag,
  Button,
  Input,
  Select,
  DatePicker,
  Progress,
  Avatar,
  Tooltip,
  Badge,
  Empty,
  Segmented,
  Dropdown,
  theme,
} from "antd";
import {
  FileTextOutlined,
  FilePdfOutlined,
  FileExcelOutlined,
  DownloadOutlined,
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  PlusOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  EditOutlined,
  MoreOutlined,
  SortAscendingOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";

const { Title, Text, Paragraph } = Typography;

/**
 * Reports Page
 * Builder LLM: This page demonstrates Card grid layouts, Tag filters,
 * Badge, Progress, Dropdown menus, DatePicker, Segmented, Empty state,
 * and responsive card-based document list views.
 */

interface Report {
  key: string;
  title: string;
  client: string;
  type: string;
  status: "draft" | "review" | "final" | "archived";
  progress: number;
  author: string;
  authorInitial: string;
  date: string;
  fileType: "pdf" | "xlsx" | "docx";
  pages: number;
}

const reports: Report[] = [
  { key: "1", title: "Acme Corp — Fair Market Valuation", client: "Acme Corporation", type: "Valuation", status: "final", progress: 100, author: "Sarah Chen", authorInitial: "S", date: "2026-03-28", fileType: "pdf", pages: 42 },
  { key: "2", title: "Globex Industries — Purchase Price Allocation", client: "Globex Industries", type: "Transaction Advisory", status: "review", progress: 85, author: "James Miller", authorInitial: "J", date: "2026-03-25", fileType: "pdf", pages: 38 },
  { key: "3", title: "Q1 2026 Market Analysis — Industrial Sector", client: "Internal", type: "Market Research", status: "final", progress: 100, author: "Emily Park", authorInitial: "E", date: "2026-03-22", fileType: "pdf", pages: 24 },
  { key: "4", title: "Wayne Enterprises — Goodwill Impairment Test", client: "Wayne Enterprises", type: "Valuation", status: "draft", progress: 45, author: "David Kim", authorInitial: "D", date: "2026-03-20", fileType: "docx", pages: 18 },
  { key: "5", title: "Initech LLC — Solvency Opinion", client: "Initech LLC", type: "Dispute Advisory", status: "review", progress: 72, author: "Sarah Chen", authorInitial: "S", date: "2026-03-18", fileType: "pdf", pages: 31 },
  { key: "6", title: "Umbrella Corp — Financial Due Diligence", client: "Umbrella Corp", type: "Transaction Advisory", status: "draft", progress: 30, author: "James Miller", authorInitial: "J", date: "2026-03-15", fileType: "xlsx", pages: 56 },
  { key: "7", title: "Oscorp — Intangible Asset Valuation", client: "Oscorp", type: "Valuation", status: "archived", progress: 100, author: "Emily Park", authorInitial: "E", date: "2026-02-28", fileType: "pdf", pages: 35 },
  { key: "8", title: "Stark Industries — Preliminary Engagement Letter", client: "Stark Industries", type: "M&A Advisory", status: "draft", progress: 15, author: "David Kim", authorInitial: "D", date: "2026-03-30", fileType: "docx", pages: 8 },
];

const statusConfig: Record<string, { color: string; label: string }> = {
  draft: { color: "default", label: "Draft" },
  review: { color: "processing", label: "In Review" },
  final: { color: "success", label: "Final" },
  archived: { color: "warning", label: "Archived" },
};

const fileIcons: Record<string, React.ReactNode> = {
  pdf: <FilePdfOutlined style={{ color: "#ff4d4f", fontSize: 24 }} />,
  xlsx: <FileExcelOutlined style={{ color: "#52c41a", fontSize: 24 }} />,
  docx: <FileTextOutlined style={{ color: "#1677ff", fontSize: 24 }} />,
};

const cardActions = (report: Report): MenuProps["items"] => [
  { key: "view", icon: <EyeOutlined />, label: "View Report" },
  { key: "edit", icon: <EditOutlined />, label: "Edit" },
  { key: "download", icon: <DownloadOutlined />, label: `Download .${report.fileType}` },
];

export default function ReportsPage() {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<string>("Grid");
  const { token } = theme.useToken();

  const filtered = reports.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchText.toLowerCase()) ||
      r.client.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    const matchesType = typeFilter === "all" || r.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const statusCounts = {
    all: reports.length,
    draft: reports.filter((r) => r.status === "draft").length,
    review: reports.filter((r) => r.status === "review").length,
    final: reports.filter((r) => r.status === "final").length,
    archived: reports.filter((r) => r.status === "archived").length,
  };

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      {/* ── Header ── */}
      <Flex justify="space-between" align="center" wrap="wrap" gap="middle">
        <Title level={3} style={{ margin: 0 }}>
          Reports
        </Title>
        <Button type="primary" icon={<PlusOutlined />}>
          New Report
        </Button>
      </Flex>

      {/* ── Status Summary Cards ── */}
      <Row gutter={[12, 12]}>
        {(["all", "draft", "review", "final", "archived"] as const).map((status) => (
          <Col xs={12} sm={8} md={4} key={status}>
            <Card
              size="small"
              hoverable
              onClick={() => setStatusFilter(status)}
              style={{
                borderColor: statusFilter === status ? token.colorPrimary : undefined,
                cursor: "pointer",
              }}
            >
              <Flex vertical align="center" gap={4}>
                <Text strong style={{ fontSize: 20 }}>
                  {statusCounts[status]}
                </Text>
                <Text type="secondary" style={{ fontSize: 12, textTransform: "capitalize" }}>
                  {status === "all" ? "All Reports" : status}
                </Text>
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ── Filters Bar ── */}
      <Card size="small">
        <Flex wrap="wrap" gap="small" align="center">
          <Input
            placeholder="Search reports..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 240 }}
            allowClear
          />
          <Select
            value={typeFilter}
            onChange={setTypeFilter}
            style={{ width: 180 }}
            options={[
              { label: "All Types", value: "all" },
              { label: "Valuation", value: "Valuation" },
              { label: "Transaction Advisory", value: "Transaction Advisory" },
              { label: "Dispute Advisory", value: "Dispute Advisory" },
              { label: "M&A Advisory", value: "M&A Advisory" },
              { label: "Market Research", value: "Market Research" },
            ]}
          />
          <DatePicker.RangePicker style={{ width: 260 }} />
          <div style={{ flex: 1 }} />
          <Segmented
            options={["Grid", "List"]}
            value={viewMode}
            onChange={(val) => setViewMode(val as string)}
          />
        </Flex>
      </Card>

      {/* ── Report Cards ── */}
      {filtered.length === 0 ? (
        <Card>
          <Empty description="No reports match your filters" />
        </Card>
      ) : viewMode === "Grid" ? (
        <Row gutter={[16, 16]}>
          {filtered.map((report) => (
            <Col xs={24} sm={12} lg={8} xl={6} key={report.key}>
              <Badge.Ribbon
                text={statusConfig[report.status].label}
                color={
                  report.status === "final"
                    ? "green"
                    : report.status === "review"
                    ? "blue"
                    : report.status === "archived"
                    ? "orange"
                    : "default"
                }
              >
                <Card
                  hoverable
                  styles={{ body: { padding: 16 } }}
                  actions={[
                    <Tooltip title="Preview" key="eye">
                      <EyeOutlined />
                    </Tooltip>,
                    <Tooltip title="Download" key="dl">
                      <DownloadOutlined />
                    </Tooltip>,
                    <Dropdown menu={{ items: cardActions(report) }} key="more">
                      <MoreOutlined />
                    </Dropdown>,
                  ]}
                >
                  <Flex vertical gap="small">
                    <Flex align="center" gap="small">
                      {fileIcons[report.fileType]}
                      <div style={{ minWidth: 0 }}>
                        <Text strong ellipsis style={{ display: "block" }}>
                          {report.title}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {report.client}
                        </Text>
                      </div>
                    </Flex>

                    <Flex justify="space-between" align="center">
                      <Tag>{report.type}</Tag>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {report.pages} pages
                      </Text>
                    </Flex>

                    <Progress
                      percent={report.progress}
                      size="small"
                      status={report.status === "final" ? "success" : "active"}
                      showInfo={false}
                    />

                    <Flex justify="space-between" align="center">
                      <Flex align="center" gap={6}>
                        <Avatar size="small" style={{ backgroundColor: token.colorPrimary, fontSize: 11 }}>
                          {report.authorInitial}
                        </Avatar>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {report.author}
                        </Text>
                      </Flex>
                      <Flex align="center" gap={4}>
                        <ClockCircleOutlined style={{ fontSize: 11, color: token.colorTextSecondary }} />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                          {report.date}
                        </Text>
                      </Flex>
                    </Flex>
                  </Flex>
                </Card>
              </Badge.Ribbon>
            </Col>
          ))}
        </Row>
      ) : (
        /* ── List View ── */
        <Card styles={{ body: { padding: 0 } }}>
          <Flex vertical>
            {filtered.map((report, idx) => (
              <div
                key={report.key}
                style={{
                  padding: "12px 16px",
                  borderBottom: idx < filtered.length - 1 ? `1px solid ${token.colorBorderSecondary}` : undefined,
                }}
              >
                <Flex align="center" gap="middle" wrap="wrap">
                  {fileIcons[report.fileType]}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <Text strong>{report.title}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {report.client} &middot; {report.type}
                    </Text>
                  </div>
                  <Tag color={statusConfig[report.status].color}>
                    {statusConfig[report.status].label}
                  </Tag>
                  <Progress
                    percent={report.progress}
                    size="small"
                    style={{ width: 100 }}
                    status={report.status === "final" ? "success" : "active"}
                  />
                  <Flex align="center" gap={6}>
                    <Avatar size="small" style={{ backgroundColor: token.colorPrimary, fontSize: 11 }}>
                      {report.authorInitial}
                    </Avatar>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {report.date}
                    </Text>
                  </Flex>
                  <Flex gap={4}>
                    <Button type="text" size="small" icon={<EyeOutlined />} />
                    <Button type="text" size="small" icon={<DownloadOutlined />} />
                    <Dropdown menu={{ items: cardActions(report) }}>
                      <Button type="text" size="small" icon={<MoreOutlined />} />
                    </Dropdown>
                  </Flex>
                </Flex>
              </div>
            ))}
          </Flex>
        </Card>
      )}
    </Flex>
  );
}

"use client";

import React, { useState } from 'react';
import {
  Card,
  Col,
  Flex,
  Input,
  Pagination,
  Row,
  Select,
  Statistic,
  Table,
  Tag,
  Typography,
} from 'antd';
import type { TableColumnsType } from 'antd';
import {
  SearchOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  UserOutlined,
  AuditOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';
import type { AuditLog } from '../../../lib/types';

const { Title, Text } = Typography;

function getActionTagColor(action: string): string {
  if (action.includes('created') || action.includes('granted')) return 'success';
  if (action.includes('deleted') || action.includes('revoked') || action.includes('suspended')) return 'error';
  if (action.includes('updated') || action.includes('modified')) return 'processing';
  return 'default';
}

function formatTimestamp(ts: string) {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatAction(action: string) {
  return action
    .split('.')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' → ');
}

export default function AuditLogsPage() {
  const { auditLogs, tenants } = useAppContext();
  const [search, setSearch] = useState('');
  const [tenantFilter, setTenantFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const actionCategories = [...new Set(auditLogs.map((l) => l.action.split('.')[0]))];

  const filteredLogs = auditLogs.filter((log) => {
    const matchSearch =
      log.actor.toLowerCase().includes(search.toLowerCase()) ||
      log.target.toLowerCase().includes(search.toLowerCase()) ||
      log.details.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase());
    const matchTenant = tenantFilter === 'all' || log.tenantId === tenantFilter;
    const matchAction = actionFilter === 'all' || log.action.startsWith(actionFilter);
    return matchSearch && matchTenant && matchAction;
  });

  const paginatedLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize);

  const today = new Date().toDateString();
  const todayCount = auditLogs.filter(
    (l) => new Date(l.timestamp).toDateString() === today
  ).length;
  const userActions = auditLogs.filter((l) => l.action.startsWith('user')).length;
  const systemActions = auditLogs.filter((l) => !l.action.startsWith('user')).length;

  const summaryStats = [
    {
      title: 'Total Events',
      value: auditLogs.length,
      icon: <AuditOutlined style={{ fontSize: 20, color: '#1890ff' }} />,
      bg: '#e6f4ff',
    },
    {
      title: "Today's Events",
      value: todayCount,
      icon: <ClockCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />,
      bg: '#f6ffed',
    },
    {
      title: 'User Actions',
      value: userActions,
      icon: <UserOutlined style={{ fontSize: 20, color: '#722ed1' }} />,
      bg: '#f9f0ff',
    },
    {
      title: 'System Actions',
      value: systemActions,
      icon: <FileTextOutlined style={{ fontSize: 20, color: '#fa8c16' }} />,
      bg: '#fff7e6',
    },
  ];

  const getTenantName = (id: string) => {
    if (id === 'system') return 'System';
    return tenants.find((t) => t.id === id)?.name || id;
  };

  const columns: TableColumnsType<AuditLog> = [
    {
      title: 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 180,
      render: (ts: string) => (
        <Text className="mono-text" style={{ color: '#595959' }}>
          {formatTimestamp(ts)}
        </Text>
      ),
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (action: string) => (
        <Tag color={getActionTagColor(action)} style={{ fontSize: 12 }}>
          {formatAction(action)}
        </Tag>
      ),
    },
    {
      title: 'Actor',
      dataIndex: 'actor',
      key: 'actor',
      render: (actor: string) => <Text strong style={{ fontSize: 13 }}>{actor}</Text>,
    },
    {
      title: 'Target',
      dataIndex: 'target',
      key: 'target',
      render: (target: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{target}</Text>,
    },
    {
      title: 'Tenant',
      dataIndex: 'tenantId',
      key: 'tenant',
      responsive: ['md'],
      render: (tenantId: string) => (
        <Tag color="blue" style={{ fontSize: 12 }}>
          {getTenantName(tenantId)}
        </Tag>
      ),
    },
    {
      title: 'Details',
      dataIndex: 'details',
      key: 'details',
      responsive: ['lg'],
      render: (details: string) => (
        <Text style={{ fontSize: 13, color: '#595959' }} ellipsis={{ tooltip: details }}>
          {details}
        </Text>
      ),
    },
    {
      title: 'IP Address',
      dataIndex: 'ipAddress',
      key: 'ipAddress',
      responsive: ['xl'],
      render: (ip: string) => (
        <Text className="mono-text" style={{ color: '#8c8c8c' }}>
          {ip}
        </Text>
      ),
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <div>
        <Title level={3} style={{ margin: 0 }}>Audit Logs</Title>
        <Text style={{ color: '#8c8c8c' }}>Track all platform activity and administrative actions</Text>
      </div>

      {/* Stats */}
      <Row gutter={[24, 24]}>
        {summaryStats.map((stat) => (
          <Col xs={12} sm={6} key={stat.title}>
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <Flex align="center" gap={12}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: stat.bg,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {stat.icon}
                </div>
                <Statistic
                  title={<span style={{ fontSize: 12, color: '#8c8c8c' }}>{stat.title}</span>}
                  value={stat.value}
                  styles={{ content: { fontSize: 24, fontWeight: 700 } }}
                />
              </Flex>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Filters */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex gap={12} wrap="wrap">
          <Input
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Search by actor, target, or action..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{ flex: 1, maxWidth: 360 }}
            allowClear
          />
          <Select
            value={tenantFilter}
            onChange={(v) => { setTenantFilter(v); setPage(1); }}
            style={{ width: 180 }}
            options={[
              { value: 'all', label: 'All Tenants' },
              { value: 'system', label: 'System' },
              ...tenants.map((t) => ({ value: t.id, label: t.name })),
            ]}
          />
          <Select
            value={actionFilter}
            onChange={(v) => { setActionFilter(v); setPage(1); }}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: 'All Actions' },
              ...actionCategories.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) })),
            ]}
          />
        </Flex>
      </Card>

      {/* Table */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Table
          dataSource={paginatedLogs}
          columns={columns}
          rowKey="id"
          pagination={false}
          scroll={{ x: 800 }}
          size="small"
        />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination
            current={page}
            pageSize={pageSize}
            total={filteredLogs.length}
            onChange={setPage}
            showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} events`}
            showSizeChanger={false}
          />
        </div>
      </Card>
    </Flex>
  );
}

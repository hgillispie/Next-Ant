"use client";

import React, { useState, useMemo } from 'react';
import { Card, Col, Flex, Input, Pagination, Row, Select, Skeleton, Statistic, Table, Tag, Typography } from 'antd';
import type { TableColumnsType } from 'antd';
import { SearchOutlined, FileTextOutlined, ClockCircleOutlined, UserOutlined, AuditOutlined } from '@ant-design/icons';
import { useGetAuditLogsQuery, useGetTenantsQuery } from '../../../store/api';
import type { AuditLog } from '../../../lib/types';

const { Title, Text } = Typography;

function getActionColor(action: string): string {
  if (action.includes('created') || action.includes('granted')) return 'success';
  if (action.includes('deleted') || action.includes('revoked') || action.includes('suspended')) return 'error';
  if (action.includes('updated') || action.includes('modified')) return 'processing';
  return 'default';
}
function formatTs(ts: string) {
  return new Date(ts).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
}
function formatAction(a: string) {
  return a.split('.').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
}

export default function AuditLogsPage() {
  const { data: auditLogs = [], isLoading } = useGetAuditLogsQuery();
  const { data: tenants = [] } = useGetTenantsQuery();
  const [search, setSearch] = useState('');
  const [tenantFilter, setTenantFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const actionCats = useMemo(() => [...new Set(auditLogs.map((l) => l.action.split('.')[0]))], [auditLogs]);

  const filtered = useMemo(() => auditLogs.filter((l) => {
    const ms = l.actor.toLowerCase().includes(search.toLowerCase()) || l.target.toLowerCase().includes(search.toLowerCase()) || l.details.toLowerCase().includes(search.toLowerCase());
    const mt = tenantFilter === 'all' || l.tenantId === tenantFilter;
    const ma = actionFilter === 'all' || l.action.startsWith(actionFilter);
    return ms && mt && ma;
  }), [auditLogs, search, tenantFilter, actionFilter]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const getTenantName = (id: string) => id === 'system' ? 'System' : tenants.find((t) => t.id === id)?.name || id;

  const columns: TableColumnsType<AuditLog> = [
    { title: 'Timestamp', dataIndex: 'timestamp', key: 'ts', width: 180, render: (ts: string) => <Text className="mono-text" style={{ color: '#595959' }}>{formatTs(ts)}</Text> },
    { title: 'Action', dataIndex: 'action', key: 'action', render: (a: string) => <Tag color={getActionColor(a)}>{formatAction(a)}</Tag> },
    { title: 'Actor', dataIndex: 'actor', key: 'actor', render: (a: string) => <Text strong style={{ fontSize: 13 }}>{a}</Text> },
    { title: 'Target', dataIndex: 'target', key: 'target', render: (t: string) => <Text style={{ fontSize: 13, color: '#595959' }}>{t}</Text> },
    { title: 'Tenant', dataIndex: 'tenantId', key: 'tenant', responsive: ['md'], render: (id: string) => <Tag color="blue">{getTenantName(id)}</Tag> },
    { title: 'Details', dataIndex: 'details', key: 'details', responsive: ['lg'], render: (d: string) => <Text style={{ fontSize: 13, color: '#595959' }} ellipsis={{ tooltip: d }}>{d}</Text> },
    { title: 'IP', dataIndex: 'ipAddress', key: 'ip', responsive: ['xl'], render: (ip: string) => <Text className="mono-text" style={{ color: '#8c8c8c' }}>{ip}</Text> },
  ];

  const userActions = auditLogs.filter((l) => l.action.startsWith('user')).length;
  const stats = [
    { title: 'Total Events', value: auditLogs.length, icon: <AuditOutlined style={{ fontSize: 20, color: '#1890ff' }} />, gradient: 'linear-gradient(135deg, #e6f7ff, #bae7ff)' },
    { title: 'Today', value: 0, icon: <ClockCircleOutlined style={{ fontSize: 20, color: '#52c41a' }} />, gradient: 'linear-gradient(135deg, #f6ffed, #d9f7be)' },
    { title: 'User Actions', value: userActions, icon: <UserOutlined style={{ fontSize: 20, color: '#722ed1' }} />, gradient: 'linear-gradient(135deg, #f9f0ff, #efdbff)' },
    { title: 'System Actions', value: auditLogs.length - userActions, icon: <FileTextOutlined style={{ fontSize: 20, color: '#fa8c16' }} />, gradient: 'linear-gradient(135deg, #fff7e6, #ffe7ba)' },
  ];

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Title level={3} style={{ margin: 0 }}>Audit Logs</Title>
        <Text style={{ color: '#8c8c8c' }}>Track all platform activity and administrative actions</Text>
      </div>

      <Row gutter={[16, 16]}>
        {stats.map((s, i) => (
          <Col xs={12} sm={6} key={s.title}>
            <Card className={`stat-card animate-fade-in-up delay-${(i + 1) * 100}`} variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}>
              {isLoading ? <Skeleton active paragraph={{ rows: 1 }} /> : (
                <Flex align="center" gap={10}>
                  <div className="stat-icon-wrap" style={{ width: 44, height: 44, background: s.gradient, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</div>
                  <Statistic title={<span style={{ fontSize: 12, color: '#8c8c8c' }}>{s.title}</span>} value={s.value} styles={{ content: { fontSize: 24, fontWeight: 700 } }} />
                </Flex>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-300">
        <Flex gap={12} wrap="wrap">
          <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search logs..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ flex: 1, maxWidth: 320 }} allowClear />
          <Select value={tenantFilter} onChange={(v) => { setTenantFilter(v); setPage(1); }} style={{ width: 170 }} options={[{ value: 'all', label: 'All Tenants' }, { value: 'system', label: 'System' }, ...tenants.map((t) => ({ value: t.id, label: t.name }))]} />
          <Select value={actionFilter} onChange={(v) => { setActionFilter(v); setPage(1); }} style={{ width: 150 }} options={[{ value: 'all', label: 'All Actions' }, ...actionCats.map((c) => ({ value: c, label: c.charAt(0).toUpperCase() + c.slice(1) }))]} />
        </Flex>
      </Card>

      <Card variant="borderless" style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }} className="animate-fade-in-up delay-400">
        <Table dataSource={paginated} columns={columns} rowKey="id" pagination={false} scroll={{ x: 800 }} size="small" loading={isLoading} />
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Pagination current={page} pageSize={pageSize} total={filtered.length} onChange={setPage} showTotal={(t, r) => `${r[0]}-${r[1]} of ${t}`} showSizeChanger={false} />
        </div>
      </Card>
    </Flex>
  );
}

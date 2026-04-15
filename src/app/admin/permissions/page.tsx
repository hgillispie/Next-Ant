"use client";

import React, { useState } from 'react';
import {
  Card,
  Col,
  Flex,
  Input,
  Row,
  Select,
  Statistic,
  Tag,
  Typography,
} from 'antd';
import {
  SearchOutlined,
  LockOutlined,
  TeamOutlined,
  SafetyOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import { useAppContext } from '../../../lib/AppContext';

const { Title, Text, Paragraph } = Typography;

const categoryIcons: Record<string, React.ReactNode> = {
  'Dashboard': <AppstoreOutlined style={{ fontSize: 18, color: '#1890ff' }} />,
  'User Management': <TeamOutlined style={{ fontSize: 18, color: '#52c41a' }} />,
  'Tenant Management': <SafetyOutlined style={{ fontSize: 18, color: '#722ed1' }} />,
  'Application Management': <AppstoreOutlined style={{ fontSize: 18, color: '#fa8c16' }} />,
  'Audit & Reporting': <LockOutlined style={{ fontSize: 18, color: '#08979c' }} />,
};

const categoryColors: Record<string, string> = {
  'Dashboard': '#e6f4ff',
  'User Management': '#f6ffed',
  'Tenant Management': '#f9f0ff',
  'Application Management': '#fff7e6',
  'Audit & Reporting': '#e6fffb',
};

export default function PermissionsPage() {
  const { permissions, roles, users } = useAppContext();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = [...new Set(permissions.map((p) => p.category))];

  const filteredPermissions = permissions.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const grouped: Record<string, typeof permissions> = {};
  filteredPermissions.forEach((p) => {
    if (!grouped[p.category]) grouped[p.category] = [];
    grouped[p.category].push(p);
  });

  const summaryStats = [
    {
      title: 'Total Permissions',
      value: permissions.length,
      icon: <LockOutlined style={{ fontSize: 20, color: '#1890ff' }} />,
      bg: '#e6f4ff',
    },
    {
      title: 'Categories',
      value: categories.length,
      icon: <AppstoreOutlined style={{ fontSize: 20, color: '#722ed1' }} />,
      bg: '#f9f0ff',
    },
    {
      title: 'Active Roles',
      value: roles.length,
      icon: <SafetyOutlined style={{ fontSize: 20, color: '#52c41a' }} />,
      bg: '#f6ffed',
    },
    {
      title: 'Total Users',
      value: users.length,
      icon: <TeamOutlined style={{ fontSize: 20, color: '#fa8c16' }} />,
      bg: '#fff7e6',
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* Header */}
      <div>
        <Title level={3} style={{ margin: 0 }}>Permissions</Title>
        <Text style={{ color: '#8c8c8c' }}>
          View and understand all permissions available on the platform
        </Text>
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
            placeholder="Search permissions by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, maxWidth: 400 }}
            allowClear
          />
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 200 }}
            options={[
              { value: 'all', label: 'All Categories' },
              ...categories.map((c) => ({ value: c, label: c })),
            ]}
          />
        </Flex>
      </Card>

      {/* Permissions by category */}
      {Object.entries(grouped).map(([category, perms]) => (
        <div key={category}>
          {/* Category header */}
          <Flex align="center" gap={10} style={{ marginBottom: 16 }}>
            <div
              style={{
                width: 36,
                height: 36,
                background: categoryColors[category] || '#f5f5f5',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {categoryIcons[category] || <LockOutlined style={{ fontSize: 16, color: '#1890ff' }} />}
            </div>
            <Title level={5} style={{ margin: 0 }}>{category}</Title>
            <Tag color="blue">{perms.length} permissions</Tag>
          </Flex>

          {/* Permission cards */}
          <Row gutter={[16, 16]} style={{ marginBottom: 8 }}>
            {perms.map((perm) => (
              <Col xs={24} sm={12} lg={8} key={perm.id}>
                <Card
                  className="permission-card"
                  size="small"
                  variant="borderless"
                  style={{ boxShadow: '0 2px 6px rgba(0,0,0,0.04)', border: '1px solid #f0f0f0' }}
                  styles={{ body: { padding: '16px 18px' } }}
                >
                  {/* Lock icon */}
                  <Flex align="flex-start" gap={10}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        background: '#e6f4ff',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <LockOutlined style={{ fontSize: 14, color: '#1890ff' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <Flex align="center" gap={6} style={{ marginBottom: 4 }}>
                        <Text strong style={{ fontSize: 13 }}>{perm.name}</Text>
                        <Tag style={{ fontSize: 10, margin: 0 }}>{perm.id}</Tag>
                      </Flex>
                      <Paragraph
                        style={{ margin: '0 0 12px', fontSize: 12, color: '#595959' }}
                        ellipsis={{ rows: 2 }}
                      >
                        {perm.description}
                      </Paragraph>

                      {/* Counts */}
                      <Flex gap={8}>
                        <div
                          style={{
                            padding: '3px 10px',
                            background: '#f9f0ff',
                            borderRadius: 4,
                            flex: 1,
                            textAlign: 'center',
                          }}
                        >
                          <Text strong style={{ fontSize: 14, color: '#722ed1', display: 'block' }}>
                            {perm.roleCount}
                          </Text>
                          <Text style={{ fontSize: 11, color: '#722ed1' }}>Roles</Text>
                        </div>
                        <div
                          style={{
                            padding: '3px 10px',
                            background: '#f6ffed',
                            borderRadius: 4,
                            flex: 1,
                            textAlign: 'center',
                          }}
                        >
                          <Text strong style={{ fontSize: 14, color: '#52c41a', display: 'block' }}>
                            {perm.userCount}
                          </Text>
                          <Text style={{ fontSize: 11, color: '#52c41a' }}>Users</Text>
                        </div>
                      </Flex>
                    </div>
                  </Flex>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </Flex>
  );
}

"use client";

import React, { useState, useMemo } from 'react';
import { Card, Col, Flex, Input, Row, Select, Skeleton, Statistic, Tag, Typography } from 'antd';
import { SearchOutlined, LockOutlined, TeamOutlined, SafetyOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useGetPermissionsQuery, useGetRolesQuery, useGetUsersQuery } from '../../../store/api';

const { Title, Text, Paragraph } = Typography;

const categoryIcons: Record<string, React.ReactNode> = {
  'Dashboard': <AppstoreOutlined style={{ fontSize: 18, color: '#1890ff' }} />,
  'User Management': <TeamOutlined style={{ fontSize: 18, color: '#52c41a' }} />,
  'Tenant Management': <SafetyOutlined style={{ fontSize: 18, color: '#722ed1' }} />,
  'Application Management': <AppstoreOutlined style={{ fontSize: 18, color: '#fa8c16' }} />,
  'Audit & Reporting': <LockOutlined style={{ fontSize: 18, color: '#08979c' }} />,
};

const categoryGradients: Record<string, string> = {
  'Dashboard': 'linear-gradient(135deg, #e6f7ff, #bae7ff)',
  'User Management': 'linear-gradient(135deg, #f6ffed, #d9f7be)',
  'Tenant Management': 'linear-gradient(135deg, #f9f0ff, #efdbff)',
  'Application Management': 'linear-gradient(135deg, #fff7e6, #ffe7ba)',
  'Audit & Reporting': 'linear-gradient(135deg, #e6fffb, #b5f5ec)',
};

export default function PermissionsPage() {
  const { data: permissions = [], isLoading } = useGetPermissionsQuery();
  const { data: roles = [] } = useGetRolesQuery();
  const { data: users = [] } = useGetUsersQuery();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = useMemo(() => [...new Set(permissions.map((p) => p.category))], [permissions]);

  const filtered = useMemo(() => permissions.filter((p) => {
    return (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())) &&
      (categoryFilter === 'all' || p.category === categoryFilter);
  }), [permissions, search, categoryFilter]);

  const grouped = useMemo(() => {
    const g: Record<string, typeof permissions> = {};
    filtered.forEach((p) => { if (!g[p.category]) g[p.category] = []; g[p.category].push(p); });
    return g;
  }, [filtered]);

  const stats = [
    { title: 'Permissions', value: permissions.length, icon: <LockOutlined style={{ fontSize: 20, color: '#1890ff' }} />, gradient: 'linear-gradient(135deg, #e6f7ff, #bae7ff)' },
    { title: 'Categories', value: categories.length, icon: <AppstoreOutlined style={{ fontSize: 20, color: '#722ed1' }} />, gradient: 'linear-gradient(135deg, #f9f0ff, #efdbff)' },
    { title: 'Active Roles', value: roles.length, icon: <SafetyOutlined style={{ fontSize: 20, color: '#52c41a' }} />, gradient: 'linear-gradient(135deg, #f6ffed, #d9f7be)' },
    { title: 'Total Users', value: users.length, icon: <TeamOutlined style={{ fontSize: 20, color: '#fa8c16' }} />, gradient: 'linear-gradient(135deg, #fff7e6, #ffe7ba)' },
  ];

  return (
    <Flex vertical gap={20}>
      <div className="animate-fade-in-up">
        <Title level={3} style={{ margin: 0 }}>Permissions</Title>
        <Text style={{ color: '#8c8c8c' }}>View all permissions available on the platform</Text>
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
          <Input prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} placeholder="Search permissions..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, maxWidth: 360 }} allowClear />
          <Select value={categoryFilter} onChange={setCategoryFilter} style={{ width: 200 }} options={[{ value: 'all', label: 'All Categories' }, ...categories.map((c) => ({ value: c, label: c }))]} />
        </Flex>
      </Card>

      {Object.entries(grouped).map(([category, perms], catIdx) => (
        <div key={category} className={`animate-fade-in-up delay-${Math.min((catIdx + 3) * 100, 500)}`}>
          <Flex align="center" gap={10} style={{ marginBottom: 12 }}>
            <div style={{ width: 36, height: 36, background: categoryGradients[category] || '#f5f5f5', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {categoryIcons[category] || <LockOutlined style={{ fontSize: 16, color: '#1890ff' }} />}
            </div>
            <Title level={5} style={{ margin: 0 }}>{category}</Title>
            <Tag color="blue">{perms.length}</Tag>
          </Flex>
          <Row gutter={[12, 12]} style={{ marginBottom: 8 }}>
            {perms.map((perm) => (
              <Col xs={24} sm={12} lg={8} key={perm.id}>
                <Card className="permission-card" size="small" variant="borderless" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #f0f0f0', borderRadius: 10 }} styles={{ body: { padding: '14px 16px' } }}>
                  <Flex align="flex-start" gap={10}>
                    <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #e6f7ff, #bae7ff)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                      <LockOutlined style={{ fontSize: 13, color: '#1890ff' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Flex align="center" gap={6} style={{ marginBottom: 4 }}>
                        <Text strong style={{ fontSize: 13 }}>{perm.name}</Text>
                        <Tag style={{ fontSize: 10, margin: 0 }}>{perm.id}</Tag>
                      </Flex>
                      <Paragraph style={{ margin: '0 0 10px', fontSize: 12, color: '#595959' }} ellipsis={{ rows: 2 }}>{perm.description}</Paragraph>
                      <Flex gap={6}>
                        <div style={{ padding: '2px 8px', background: 'linear-gradient(135deg, #f9f0ff, #efdbff)', borderRadius: 4, textAlign: 'center', flex: 1 }}>
                          <Text strong style={{ fontSize: 13, color: '#722ed1', display: 'block' }}>{perm.roleCount}</Text>
                          <Text style={{ fontSize: 10, color: '#722ed1' }}>Roles</Text>
                        </div>
                        <div style={{ padding: '2px 8px', background: 'linear-gradient(135deg, #f6ffed, #d9f7be)', borderRadius: 4, textAlign: 'center', flex: 1 }}>
                          <Text strong style={{ fontSize: 13, color: '#52c41a', display: 'block' }}>{perm.userCount}</Text>
                          <Text style={{ fontSize: 10, color: '#52c41a' }}>Users</Text>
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

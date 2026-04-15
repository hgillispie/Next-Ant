"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button, Card, Empty, Flex, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, ShopOutlined } from '@ant-design/icons';
import { useAppContext } from '../../../../lib/AppContext';

const { Title, Text, Paragraph } = Typography;

const statusColors: Record<string, string> = {
  active: 'success',
  trial: 'warning',
  suspended: 'error',
};

const appNameMap: Record<string, string> = {
  'app-1': 'Analytics Hub',
  'app-2': 'CRM Suite',
  'app-3': 'Security Ops',
  'app-4': 'Data Warehouse',
};

export default function TenantDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { tenants, users } = useAppContext();

  const tenantId = params.tenantId as string;
  const tenant = tenants.find((t) => t.id === tenantId);
  const tenantUsers = users.filter((u) => u.tenantId === tenantId);

  if (!tenant) {
    return (
      <Flex vertical align="center" justify="center" style={{ padding: 80 }}>
        <Empty description="Tenant not found" />
        <Button style={{ marginTop: 16 }} onClick={() => router.push('/admin/tenants')}>
          Back to Tenants
        </Button>
      </Flex>
    );
  }

  return (
    <Flex vertical gap={24}>
      {/* Back */}
      <div>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => router.push('/admin/tenants')}
          style={{ padding: 0, color: '#595959' }}
        >
          Back to Tenants
        </Button>
      </div>

      {/* Tenant header */}
      <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex align="center" gap={20}>
          <div
            style={{
              width: 72,
              height: 72,
              background: 'linear-gradient(135deg, #1890ff, #722ed1)',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShopOutlined style={{ fontSize: 32, color: '#fff' }} />
          </div>
          <div style={{ flex: 1 }}>
            <Flex align="center" gap={12} style={{ marginBottom: 4 }}>
              <Title level={2} style={{ margin: 0 }}>{tenant.name}</Title>
              <Tag color={statusColors[tenant.status]}>
                {tenant.status.charAt(0).toUpperCase() + tenant.status.slice(1)}
              </Tag>
            </Flex>
            <Text style={{ color: '#8c8c8c' }}>{tenant.domain}</Text>
            <Flex gap={16} style={{ marginTop: 8 }}>
              <Text style={{ fontSize: 13 }}>
                <strong>{tenant.users}</strong> users
              </Text>
              <Text style={{ fontSize: 13 }}>
                <strong>{tenant.applications.length}</strong> apps
              </Text>
              <Text style={{ fontSize: 13 }}>
                Plan: <Tag>{tenant.plan}</Tag>
              </Text>
              <Text style={{ fontSize: 13, color: '#8c8c8c' }}>
                Since {new Date(tenant.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </Text>
            </Flex>
          </div>
          <Flex gap={8}>
            <Button>Edit Tenant</Button>
            <Button type="primary">Manage Access</Button>
          </Flex>
        </Flex>
      </Card>

      {/* Details grid */}
      <Flex gap={24} wrap="wrap">
        {/* Applications */}
        <Card
          title="Application Access"
          variant="borderless"
          style={{ flex: 1, minWidth: 300, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <Flex vertical gap={12}>
            {tenant.applications.map((appId) => (
              <Flex key={appId} align="center" justify="space-between">
                <Text strong>{appNameMap[appId] || appId}</Text>
                <Tag color="success">Active</Tag>
              </Flex>
            ))}
            {tenant.applications.length === 0 && (
              <Text style={{ color: '#8c8c8c' }}>No applications assigned</Text>
            )}
          </Flex>
        </Card>

        {/* Users */}
        <Card
          title={`Users (${tenantUsers.length})`}
          variant="borderless"
          style={{ flex: 1, minWidth: 300, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          extra={
            <Button type="link" size="small" onClick={() => router.push('/admin/users')} style={{ padding: 0 }}>
              View All
            </Button>
          }
        >
          <Flex vertical gap={12}>
            {tenantUsers.slice(0, 5).map((user) => (
              <Flex key={user.id} justify="space-between" align="center">
                <Flex align="center" gap={8}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: '#1890ff',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <Text strong style={{ fontSize: 13 }}>{user.name}</Text>
                    <Text style={{ display: 'block', fontSize: 12, color: '#8c8c8c' }}>{user.role}</Text>
                  </div>
                </Flex>
                <Tag color={user.status === 'active' ? 'success' : user.status === 'suspended' ? 'error' : 'default'}>
                  {user.status}
                </Tag>
              </Flex>
            ))}
            {tenantUsers.length === 0 && (
              <Text style={{ color: '#8c8c8c' }}>No users in this tenant</Text>
            )}
          </Flex>
        </Card>
      </Flex>

      {/* Contact info */}
      <Card title="Contact Information" variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Flex gap={40} wrap="wrap">
          <div>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Contact Email</Text>
            <Paragraph style={{ margin: 0, fontWeight: 600 }}>{tenant.contactEmail}</Paragraph>
          </div>
          <div>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Domain</Text>
            <Paragraph style={{ margin: 0, fontWeight: 600 }}>{tenant.domain}</Paragraph>
          </div>
          <div>
            <Text style={{ fontSize: 12, color: '#8c8c8c' }}>Created</Text>
            <Paragraph style={{ margin: 0, fontWeight: 600 }}>
              {new Date(tenant.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </Paragraph>
          </div>
        </Flex>
      </Card>
    </Flex>
  );
}

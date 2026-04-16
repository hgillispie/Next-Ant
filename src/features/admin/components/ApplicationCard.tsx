"use client";

import React from 'react';
import { Button, Card, Dropdown, Flex, Typography } from 'antd';
import { AppstoreOutlined, MoreOutlined, TeamOutlined } from '@ant-design/icons';
import type { Application } from '@/types';

const { Title, Paragraph, Text } = Typography;

interface ApplicationCardProps {
  app: Application;
  menuProps: { items: any[]; onClick: (info: { key: string }) => void };
  index?: number;
}

export default function ApplicationCard({ app, menuProps, index = 0 }: ApplicationCardProps) {
  return (
    <Card
      className={`app-card animate-fade-in-up delay-${Math.min((index + 3) * 100, 500)}`}
      variant="borderless"
      style={{
        height: '100%',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
        borderRadius: 12,
        borderTop: `3px solid ${app.color}`,
      }}
      styles={{ body: { padding: 24 } }}
    >
      <Flex justify="space-between" align="flex-start" style={{ marginBottom: 16 }}>
        <div
          style={{
            width: 52,
            height: 52,
            background: `linear-gradient(135deg, ${app.color}, ${app.color}aa)`,
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 12px ${app.color}33`,
          }}
        >
          <AppstoreOutlined style={{ fontSize: 24, color: '#fff' }} />
        </div>
        <Dropdown menu={menuProps} trigger={['click']}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      </Flex>
      <Title level={5} style={{ margin: '0 0 8px' }}>{app.name}</Title>
      <Paragraph style={{ color: '#595959', fontSize: 13, marginBottom: 16 }} ellipsis={{ rows: 2 }}>
        {app.description}
      </Paragraph>
      <Flex gap={8} style={{ marginBottom: 16 }}>
        <Flex
          align="center"
          gap={6}
          style={{ flex: 1, padding: '8px 12px', background: '#f5f5f5', borderRadius: 8 }}
        >
          <TeamOutlined style={{ color: '#595959' }} />
          <div>
            <Text strong style={{ fontSize: 16 }}>{app.activeTenants}</Text>
            <Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>Tenants</Text>
          </div>
        </Flex>
        <Flex
          align="center"
          gap={6}
          style={{ flex: 1, padding: '8px 12px', background: 'linear-gradient(135deg, #f6ffed, #d9f7be)', borderRadius: 8 }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#52c41a', flexShrink: 0 }} />
          <div>
            <Text strong style={{ fontSize: 13, color: '#52c41a' }}>Active</Text>
            <Text style={{ fontSize: 11, color: '#8c8c8c', display: 'block', lineHeight: 1 }}>Status</Text>
          </div>
        </Flex>
      </Flex>
      <Button block>Manage Access</Button>
    </Card>
  );
}

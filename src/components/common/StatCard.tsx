"use client";

import React from 'react';
import { Card, Col, Flex, Row, Skeleton, Statistic, Typography } from 'antd';

const { Text } = Typography;

export interface StatCardItem {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  gradient?: string;
  color?: string;
}

interface StatCardProps {
  item: StatCardItem;
  index?: number;
  isLoading?: boolean;
  colSpan?: { xs?: number; sm?: number; md?: number; lg?: number };
  centered?: boolean;
}

export function StatCard({ item, index = 0, isLoading = false, centered = false }: StatCardProps) {
  return (
    <Card
      className={`stat-card animate-fade-in-up delay-${(index + 1) * 100}`}
      variant="borderless"
      style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12, textAlign: centered ? 'center' : undefined }}
    >
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 1 }} />
      ) : item.icon ? (
        <Flex align="center" gap={10}>
          <div
            className="stat-icon-wrap"
            style={{
              width: 44,
              height: 44,
              background: item.gradient || '#f5f5f5',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {item.icon}
          </div>
          <Statistic
            title={<span style={{ fontSize: 12, color: '#8c8c8c' }}>{item.title}</span>}
            value={item.value}
            styles={{ content: { fontSize: 24, fontWeight: 700, color: item.color } }}
          />
        </Flex>
      ) : (
        <Statistic
          title={<span style={{ fontSize: 13, color: '#8c8c8c' }}>{item.title}</span>}
          value={item.value}
          styles={{ content: { fontSize: 32, fontWeight: 700, color: item.color } }}
        />
      )}
    </Card>
  );
}

interface StatCardRowProps {
  items: StatCardItem[];
  isLoading?: boolean;
  colSpan?: { xs?: number; sm?: number; md?: number; lg?: number };
  centered?: boolean;
}

export default function StatCardRow({ items, isLoading = false, colSpan, centered = false }: StatCardRowProps) {
  const defaultSpan = items.length <= 3 ? { xs: 24, sm: 8 } : { xs: 12, sm: 6 };
  const span = colSpan || defaultSpan;

  return (
    <Row gutter={[16, 16]}>
      {items.map((item, i) => (
        <Col key={item.title} {...span}>
          <StatCard item={item} index={i} isLoading={isLoading} centered={centered} />
        </Col>
      ))}
    </Row>
  );
}

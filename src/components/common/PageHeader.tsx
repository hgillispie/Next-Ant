"use client";

import React from 'react';
import { Flex, Typography } from 'antd';

const { Title, Text } = Typography;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="animate-fade-in-up">
      <Flex justify="space-between" align="flex-start" gap={12} wrap="wrap">
        <div>
          <Title level={3} style={{ margin: 0 }}>{title}</Title>
          {subtitle && <Text style={{ color: '#8c8c8c' }}>{subtitle}</Text>}
        </div>
        {actions && <Flex gap={8} style={{ flexShrink: 0 }}>{actions}</Flex>}
      </Flex>
    </div>
  );
}

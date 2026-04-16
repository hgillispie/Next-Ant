"use client";

import React from 'react';
import { Flex, Switch, Typography } from 'antd';

const { Text } = Typography;

export interface ToggleSetting {
  key: string;
  label: string;
  description: string;
  checked: boolean;
  icon: React.ReactNode;
  color: string;
}

interface ToggleListProps {
  items: ToggleSetting[];
  onToggle: (key: string, val: boolean) => void;
}

export default function ToggleList({ items, onToggle }: ToggleListProps) {
  return (
    <Flex vertical gap={0}>
      {items.map((setting, idx) => (
        <div
          key={setting.key}
          className="animate-fade-in-up"
          style={{
            padding: '20px 24px',
            borderBottom: idx < items.length - 1 ? '1px solid #f5f5f5' : 'none',
            transition: 'background 0.2s ease',
            borderRadius: 8,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#fafafa')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          <Flex justify="space-between" align="center" gap={16}>
            <Flex align="center" gap={16} style={{ flex: 1, minWidth: 0 }}>
              <div
                className="stat-icon-wrap"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: `${setting.color}10`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  color: setting.color,
                  flexShrink: 0,
                }}
              >
                {setting.icon}
              </div>
              <div style={{ minWidth: 0 }}>
                <Text strong style={{ display: 'block', marginBottom: 2 }}>{setting.label}</Text>
                <Text style={{ fontSize: 13, color: '#8c8c8c' }}>{setting.description}</Text>
              </div>
            </Flex>
            <Switch
              checked={setting.checked}
              onChange={(val) => onToggle(setting.key, val)}
              style={{ flexShrink: 0 }}
            />
          </Flex>
        </div>
      ))}
    </Flex>
  );
}

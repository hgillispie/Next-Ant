"use client";

import React from 'react';
import { Card, Flex, Input, Select } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

export interface FilterConfig {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  width?: number;
}

interface SearchFilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  searchWidth?: number;
  filters?: FilterConfig[];
  delay?: number;
}

export default function SearchFilterBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  searchWidth = 280,
  filters = [],
  delay = 300,
}: SearchFilterBarProps) {
  return (
    <Card
      variant="borderless"
      style={{ boxShadow: '0 1px 6px rgba(0,0,0,0.06)', borderRadius: 12 }}
      className={`animate-fade-in-up delay-${delay}`}
    >
      <Flex gap={12} wrap="wrap">
        <Input
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ width: searchWidth }}
          allowClear
        />
        {filters.map((filter, i) => (
          <Select
            key={i}
            value={filter.value}
            onChange={filter.onChange}
            style={{ width: filter.width || 150 }}
            options={filter.options}
          />
        ))}
      </Flex>
    </Card>
  );
}

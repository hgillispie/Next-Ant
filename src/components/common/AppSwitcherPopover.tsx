"use client";

import React, { useMemo, useState } from 'react';
import {
  Button,
  Empty,
  Flex,
  Input,
  Popover,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  AppstoreAddOutlined,
  BarChartOutlined,
  TeamOutlined,
  SafetyOutlined,
  DatabaseOutlined,
  SearchOutlined,
  StarFilled,
  StarOutlined,
  ShoppingOutlined,
  MessageOutlined,
  FileTextOutlined,
  CloudOutlined,
  RocketOutlined,
  CalendarOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

interface AppItem {
  key: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  color: string;
  category: 'workspace' | 'analytics' | 'security' | 'productivity';
  badge?: string;
  external?: boolean;
}

const APPS: AppItem[] = [
  { key: 'analytics', name: 'Analytics Hub', description: 'Insights & dashboards', icon: <BarChartOutlined />, gradient: 'linear-gradient(135deg, #1890ff, #40a9ff)', color: '#1890ff', category: 'analytics', badge: 'New' },
  { key: 'crm', name: 'CRM Suite', description: 'Customer relationships', icon: <TeamOutlined />, gradient: 'linear-gradient(135deg, #52c41a, #73d13d)', color: '#52c41a', category: 'workspace' },
  { key: 'security', name: 'Security Ops', description: 'Threat monitoring', icon: <SafetyOutlined />, gradient: 'linear-gradient(135deg, #722ed1, #b37feb)', color: '#722ed1', category: 'security' },
  { key: 'warehouse', name: 'Data Warehouse', description: 'Storage & queries', icon: <DatabaseOutlined />, gradient: 'linear-gradient(135deg, #fa8c16, #ffa940)', color: '#fa8c16', category: 'analytics' },
  { key: 'commerce', name: 'Commerce', description: 'Orders & payments', icon: <ShoppingOutlined />, gradient: 'linear-gradient(135deg, #eb2f96, #ff85c0)', color: '#eb2f96', category: 'workspace' },
  { key: 'inbox', name: 'Inbox', description: 'Team messaging', icon: <MessageOutlined />, gradient: 'linear-gradient(135deg, #13c2c2, #5cdbd3)', color: '#13c2c2', category: 'productivity' },
  { key: 'docs', name: 'Documents', description: 'Knowledge base', icon: <FileTextOutlined />, gradient: 'linear-gradient(135deg, #2f54eb, #597ef7)', color: '#2f54eb', category: 'productivity' },
  { key: 'cloud', name: 'Cloud Storage', description: 'Files & backups', icon: <CloudOutlined />, gradient: 'linear-gradient(135deg, #faad14, #ffc53d)', color: '#faad14', category: 'productivity' },
  { key: 'launchpad', name: 'Launchpad', description: 'Deployments & CI', icon: <RocketOutlined />, gradient: 'linear-gradient(135deg, #f5222d, #ff7875)', color: '#f5222d', category: 'workspace', badge: 'Beta' },
  { key: 'calendar', name: 'Calendar', description: 'Events & schedule', icon: <CalendarOutlined />, gradient: 'linear-gradient(135deg, #a0d911, #b7eb8f)', color: '#a0d911', category: 'productivity' },
];

const CATEGORY_LABELS: Record<string, string> = {
  all: 'All Apps',
  workspace: 'Workspace',
  analytics: 'Analytics',
  security: 'Security',
  productivity: 'Productivity',
};

interface AppSwitcherPopoverProps {
  onSelect?: (appKey: string) => void;
}

export default function AppSwitcherPopover({ onSelect }: AppSwitcherPopoverProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>(['analytics', 'crm']);
  const [recents] = useState<string[]>(['security', 'warehouse', 'inbox']);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return APPS.filter((a) => {
      if (category !== 'all' && a.category !== category) return false;
      if (!term) return true;
      return a.name.toLowerCase().includes(term) || a.description.toLowerCase().includes(term);
    });
  }, [search, category]);

  const toggleFav = (key: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const launch = (key: string) => {
    onSelect?.(key);
    setOpen(false);
  };

  const recentApps = APPS.filter((a) => recents.includes(a.key)).slice(0, 4);
  const favApps = APPS.filter((a) => favorites.includes(a.key));

  const renderTile = (a: AppItem, idx: number) => {
    const isFav = favorites.includes(a.key);
    return (
      <button
        key={a.key}
        type="button"
        onClick={() => launch(a.key)}
        className={`app-tile animate-fade-in-up delay-${((idx % 5) + 1) * 100}`}
        style={{
          all: 'unset',
          cursor: 'pointer',
          padding: 12,
          borderRadius: 12,
          border: '1px solid #f0f0f0',
          background: '#fff',
          transition: 'all 0.25s ease',
          position: 'relative',
          display: 'block',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px)';
          e.currentTarget.style.boxShadow = `0 8px 22px ${a.color}25`;
          e.currentTarget.style.borderColor = `${a.color}50`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.borderColor = '#f0f0f0';
        }}
      >
        {/* Favorite star */}
        <span
          onClick={(e) => toggleFav(a.key, e)}
          style={{
            position: 'absolute', top: 8, right: 8, zIndex: 2,
            width: 22, height: 22, borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: isFav ? '#faad14' : '#d9d9d9',
            fontSize: 12, transition: 'all 0.2s',
          }}
        >
          {isFav ? <StarFilled /> : <StarOutlined />}
        </span>

        {a.badge && (
          <Tag
            color={a.badge === 'New' ? 'green' : 'gold'}
            style={{
              position: 'absolute', top: 8, left: 8,
              margin: 0, fontSize: 9, padding: '0 6px',
              borderRadius: 6, lineHeight: '16px', fontWeight: 700,
            }}
          >
            {a.badge}
          </Tag>
        )}

        <Flex vertical align="center" gap={8} style={{ paddingTop: 12 }}>
          <div
            className="app-tile-icon"
            style={{
              width: 44, height: 44, borderRadius: 12,
              background: a.gradient, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
              boxShadow: `0 4px 12px ${a.color}40`,
              transition: 'transform 0.3s ease',
            }}
          >
            {a.icon}
          </div>
          <div style={{ textAlign: 'center', minWidth: 0, width: '100%' }}>
            <Text strong style={{ fontSize: 12, display: 'block', color: '#1a1a2e' }} ellipsis>
              {a.name}
            </Text>
            <Text style={{ fontSize: 10, color: '#8c8c8c' }} ellipsis>
              {a.description}
            </Text>
          </div>
        </Flex>
      </button>
    );
  };

  const content = (
    <div style={{ width: 460, maxWidth: '94vw' }}>
      {/* Header */}
      <div style={{ padding: '14px 16px 12px', borderBottom: '1px solid #f0f0f0' }}>
        <Flex align="center" justify="space-between" style={{ marginBottom: 10 }}>
          <Flex align="center" gap={8}>
            <div
              style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'linear-gradient(135deg, #1890ff, #722ed1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <AppstoreAddOutlined style={{ color: '#fff', fontSize: 14 }} />
            </div>
            <div>
              <Text strong style={{ fontSize: 14 }}>App Launcher</Text>
              <Text style={{ display: 'block', fontSize: 11, color: '#8c8c8c' }}>
                {APPS.length} apps available
              </Text>
            </div>
          </Flex>
          <Button type="link" size="small" style={{ fontSize: 12, padding: 0 }}>
            Browse all <ArrowRightOutlined style={{ fontSize: 10 }} />
          </Button>
        </Flex>
        <Input
          allowClear
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search apps..."
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          variant="filled"
          style={{ borderRadius: 8 }}
        />
      </div>

      {/* Category chips */}
      <div style={{ padding: '10px 16px', borderBottom: '1px solid #f5f5f5', overflowX: 'auto' }}>
        <Flex gap={6} wrap="nowrap">
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
            <Tag.CheckableTag
              key={key}
              checked={category === key}
              onChange={() => setCategory(key)}
              style={{
                margin: 0, padding: '3px 12px', borderRadius: 14,
                fontSize: 11, fontWeight: 600, cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </Tag.CheckableTag>
          ))}
        </Flex>
      </div>

      {/* Favorites */}
      {favApps.length > 0 && !search && category === 'all' && (
        <div style={{ padding: '12px 16px 8px' }}>
          <Flex align="center" gap={6} style={{ marginBottom: 8 }}>
            <StarFilled style={{ color: '#faad14', fontSize: 11 }} />
            <Text style={{ fontSize: 11, color: '#8c8c8c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4 }}>
              Favorites
            </Text>
          </Flex>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 10,
            }}
          >
            {favApps.map((a, i) => renderTile(a, i))}
          </div>
        </div>
      )}

      {/* Recents */}
      {recentApps.length > 0 && !search && category === 'all' && (
        <div style={{ padding: '8px 16px' }}>
          <Text style={{ fontSize: 11, color: '#8c8c8c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4, display: 'block', marginBottom: 8 }}>
            Recently used
          </Text>
          <Flex gap={6} wrap="wrap">
            {recentApps.map((a) => (
              <Tooltip key={a.key} title={a.description}>
                <button
                  type="button"
                  onClick={() => launch(a.key)}
                  style={{
                    all: 'unset', cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '5px 10px 5px 5px', borderRadius: 20,
                    background: '#fafafa', border: '1px solid #f0f0f0',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.style.borderColor = `${a.color}50`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#fafafa';
                    e.currentTarget.style.borderColor = '#f0f0f0';
                  }}
                >
                  <span
                    style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: a.gradient, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11,
                    }}
                  >
                    {a.icon}
                  </span>
                  <Text style={{ fontSize: 11, color: '#595959' }}>{a.name}</Text>
                </button>
              </Tooltip>
            ))}
          </Flex>
        </div>
      )}

      {/* All apps grid */}
      <div style={{ padding: '8px 16px 16px' }}>
        <Text style={{ fontSize: 11, color: '#8c8c8c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.4, display: 'block', marginBottom: 8 }}>
          {search ? `Results (${filtered.length})` : CATEGORY_LABELS[category] || 'All Apps'}
        </Text>
        {filtered.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={<Text style={{ color: '#8c8c8c', fontSize: 12 }}>No apps match your search</Text>}
            style={{ padding: '20px 0' }}
          />
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 10,
              maxHeight: 320,
              overflowY: 'auto',
            }}
          >
            {filtered.map((a, i) => renderTile(a, i))}
          </div>
        )}
      </div>

      {/* Footer */}
      <Flex
        justify="space-between"
        align="center"
        style={{
          padding: '10px 16px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa',
        }}
      >
        <Text style={{ fontSize: 11, color: '#8c8c8c' }}>
          <kbd style={{ padding: '1px 5px', borderRadius: 4, background: '#fff', border: '1px solid #d9d9d9', fontSize: 10 }}>⌘</kbd>
          {' + '}
          <kbd style={{ padding: '1px 5px', borderRadius: 4, background: '#fff', border: '1px solid #d9d9d9', fontSize: 10 }}>K</kbd>
          {' to open'}
        </Text>
        <Button type="link" size="small" style={{ fontSize: 11, padding: 0 }}>
          Manage apps
        </Button>
      </Flex>
    </div>
  );

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement="bottomLeft"
      arrow={false}
      content={content}
      styles={{
        body: { padding: 0, borderRadius: 14, overflow: 'hidden', boxShadow: '0 12px 48px rgba(0,0,0,0.15)' },
      }}
    >
      <Flex
        align="center"
        gap={6}
        style={{
          cursor: 'pointer',
          padding: '5px 12px',
          borderRadius: 8,
          background: open ? 'linear-gradient(135deg, #e6f7ff, #f9f0ff)' : '#f5f5f5',
          border: open ? '1px solid #91d5ff' : '1px solid transparent',
          transition: 'all 0.2s',
        }}
      >
        <AppstoreAddOutlined style={{ color: open ? '#1890ff' : '#595959', fontSize: 14 }} />
        <Text style={{ fontSize: 13, color: open ? '#1890ff' : '#595959', fontWeight: open ? 600 : 400 }}>
          Apps
        </Text>
      </Flex>
    </Popover>
  );
}

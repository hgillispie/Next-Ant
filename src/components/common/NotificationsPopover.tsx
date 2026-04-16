"use client";

import React, { useMemo, useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Empty,
  Flex,
  Popover,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  BellOutlined,
  CheckCircleFilled,
  UserAddOutlined,
  SafetyOutlined,
  ShopOutlined,
  WarningFilled,
  InfoCircleFilled,
  SettingOutlined,
  CheckOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

export type NotificationType = 'info' | 'success' | 'warning' | 'alert' | 'user' | 'tenant' | 'security';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string; // ISO
  read: boolean;
  actor?: string;
}

const typeStyles: Record<NotificationType, { icon: React.ReactNode; color: string; bg: string; tag: string }> = {
  info: { icon: <InfoCircleFilled />, color: '#1890ff', bg: 'rgba(24,144,255,0.12)', tag: 'System' },
  success: { icon: <CheckCircleFilled />, color: '#52c41a', bg: 'rgba(82,196,26,0.12)', tag: 'Success' },
  warning: { icon: <WarningFilled />, color: '#faad14', bg: 'rgba(250,173,20,0.12)', tag: 'Warning' },
  alert: { icon: <WarningFilled />, color: '#ff4d4f', bg: 'rgba(255,77,79,0.12)', tag: 'Alert' },
  user: { icon: <UserAddOutlined />, color: '#722ed1', bg: 'rgba(114,46,209,0.12)', tag: 'User' },
  tenant: { icon: <ShopOutlined />, color: '#fa8c16', bg: 'rgba(250,140,22,0.12)', tag: 'Tenant' },
  security: { icon: <SafetyOutlined />, color: '#eb2f96', bg: 'rgba(235,47,150,0.12)', tag: 'Security' },
};

const defaultNotifications: NotificationItem[] = [
  {
    id: 'n1',
    type: 'security',
    title: 'New login from unrecognized device',
    description: 'Chrome on macOS · San Francisco, CA',
    timestamp: new Date(Date.now() - 3 * 60_000).toISOString(),
    read: false,
    actor: 'Security',
  },
  {
    id: 'n2',
    type: 'tenant',
    title: 'New tenant onboarded',
    description: 'Acme Corp just completed setup and added 24 users.',
    timestamp: new Date(Date.now() - 15 * 60_000).toISOString(),
    read: false,
    actor: 'Platform',
  },
  {
    id: 'n3',
    type: 'user',
    title: 'Sarah Chen joined your team',
    description: 'Granted Tenant Admin role on Analytics Hub.',
    timestamp: new Date(Date.now() - 42 * 60_000).toISOString(),
    read: false,
    actor: 'Sarah Chen',
  },
  {
    id: 'n4',
    type: 'warning',
    title: 'Storage approaching quota',
    description: 'Tenant "Globex" is at 87% of its storage allocation.',
    timestamp: new Date(Date.now() - 2 * 3600_000).toISOString(),
    read: true,
    actor: 'System',
  },
  {
    id: 'n5',
    type: 'success',
    title: 'Monthly backup completed',
    description: 'All tenant databases backed up successfully.',
    timestamp: new Date(Date.now() - 6 * 3600_000).toISOString(),
    read: true,
    actor: 'Backup Service',
  },
  {
    id: 'n6',
    type: 'info',
    title: 'Platform maintenance scheduled',
    description: 'A 15-minute maintenance window is planned for Sunday 2:00 AM UTC.',
    timestamp: new Date(Date.now() - 26 * 3600_000).toISOString(),
    read: true,
    actor: 'Ops',
  },
];

const formatRelative = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60_000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return `${d}d ago`;
};

interface NotificationsPopoverProps {
  children?: React.ReactNode;
}

export default function NotificationsPopover({ children }: NotificationsPopoverProps) {
  const [items, setItems] = useState<NotificationItem[]>(defaultNotifications);
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'alerts'>('all');

  const unreadCount = useMemo(() => items.filter((n) => !n.read).length, [items]);

  const filtered = useMemo(() => {
    if (activeTab === 'unread') return items.filter((n) => !n.read);
    if (activeTab === 'alerts') return items.filter((n) => n.type === 'alert' || n.type === 'warning' || n.type === 'security');
    return items;
  }, [activeTab, items]);

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const clearAll = () => setItems([]);
  const toggleRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  const removeOne = (id: string) => setItems((prev) => prev.filter((n) => n.id !== id));

  const content = (
    <div style={{ width: 380, maxWidth: '92vw' }}>
      {/* Header */}
      <Flex align="center" justify="space-between" style={{ padding: '14px 16px 10px' }}>
        <Flex align="center" gap={8}>
          <Text strong style={{ fontSize: 15 }}>Notifications</Text>
          {unreadCount > 0 && (
            <Tag color="blue" style={{ margin: 0, borderRadius: 10, fontSize: 11 }}>
              {unreadCount} new
            </Tag>
          )}
        </Flex>
        <Flex gap={4}>
          <Tooltip title="Mark all as read">
            <Button type="text" size="small" icon={<CheckOutlined />} onClick={markAllRead} disabled={unreadCount === 0} />
          </Tooltip>
          <Tooltip title="Clear all">
            <Button type="text" size="small" icon={<DeleteOutlined />} onClick={clearAll} disabled={items.length === 0} />
          </Tooltip>
          <Tooltip title="Notification settings">
            <Button type="text" size="small" icon={<SettingOutlined />} />
          </Tooltip>
        </Flex>
      </Flex>

      {/* Tabs */}
      <Tabs
        activeKey={activeTab}
        onChange={(k) => setActiveTab(k as typeof activeTab)}
        size="small"
        tabBarStyle={{ padding: '0 16px', margin: 0 }}
        items={[
          { key: 'all', label: `All (${items.length})` },
          { key: 'unread', label: `Unread (${unreadCount})` },
          { key: 'alerts', label: 'Alerts' },
        ]}
      />

      {/* List */}
      <div
        style={{
          maxHeight: 420,
          overflowY: 'auto',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ padding: '32px 16px' }}>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={<Text style={{ color: '#8c8c8c', fontSize: 13 }}>You&apos;re all caught up</Text>}
            />
          </div>
        ) : (
          filtered.map((n, idx) => {
            const s = typeStyles[n.type];
            return (
              <div
                key={n.id}
                className={`animate-fade-in-up delay-${((idx % 5) + 1) * 100}`}
                onClick={() => toggleRead(n.id)}
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid #f5f5f5',
                  cursor: 'pointer',
                  background: n.read ? '#fff' : 'linear-gradient(90deg, rgba(24,144,255,0.04), transparent)',
                  position: 'relative',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fafafa';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = n.read
                    ? '#fff'
                    : 'linear-gradient(90deg, rgba(24,144,255,0.04), transparent)';
                }}
              >
                {!n.read && (
                  <span
                    style={{
                      position: 'absolute', left: 6, top: '50%',
                      width: 6, height: 6, borderRadius: '50%',
                      background: s.color, transform: 'translateY(-50%)',
                      boxShadow: `0 0 0 4px ${s.color}22`,
                    }}
                  />
                )}
                <Flex align="flex-start" gap={12}>
                  <Avatar
                    size={38}
                    style={{ background: s.bg, color: s.color, flexShrink: 0, fontSize: 16 }}
                    icon={s.icon}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Flex align="center" justify="space-between" gap={6}>
                      <Text
                        strong={!n.read}
                        style={{ fontSize: 13, color: '#1a1a2e', display: 'block' }}
                        ellipsis={{ tooltip: n.title }}
                      >
                        {n.title}
                      </Text>
                      <Text style={{ fontSize: 11, color: '#bfbfbf', flexShrink: 0, whiteSpace: 'nowrap' }}>
                        {formatRelative(n.timestamp)}
                      </Text>
                    </Flex>
                    <Text style={{ fontSize: 12, color: '#595959', display: 'block', marginTop: 2 }}>
                      {n.description}
                    </Text>
                    <Flex align="center" justify="space-between" style={{ marginTop: 6 }}>
                      <Tag
                        style={{
                          margin: 0, border: 'none', fontSize: 10,
                          background: s.bg, color: s.color, fontWeight: 600, borderRadius: 6,
                        }}
                      >
                        {s.tag}
                      </Tag>
                      <Button
                        type="text"
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeOne(n.id);
                        }}
                        style={{ color: '#bfbfbf' }}
                      />
                    </Flex>
                  </div>
                </Flex>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <Flex
        justify="center"
        style={{
          padding: '10px 16px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa',
          borderRadius: '0 0 12px 12px',
        }}
      >
        <Button type="link" size="small" onClick={() => setOpen(false)} style={{ fontSize: 12 }}>
          View all notifications
        </Button>
      </Flex>
    </div>
  );

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      trigger="click"
      placement="bottomRight"
      arrow={false}
      content={content}
      styles={{
        body: { padding: 0, borderRadius: 12, overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.12)' },
      }}
    >
      {children ?? (
        <Tooltip title="Notifications" placement="bottom">
          <Badge count={unreadCount} size="small" offset={[-2, 2]}>
            <BellOutlined
              className={unreadCount > 0 ? 'animate-pulse-icon' : ''}
              style={{ fontSize: 18, cursor: 'pointer', color: open ? '#1890ff' : '#595959', transition: 'color 0.2s' }}
            />
          </Badge>
        </Tooltip>
      )}
    </Popover>
  );
}

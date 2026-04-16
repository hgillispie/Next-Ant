"use client";

import React from 'react';
import { Flex, Form, Input, Modal } from 'antd';
import type { FormInstance } from 'antd';

const brandColors = [
  { value: '#1890ff', label: 'Blue' },
  { value: '#52c41a', label: 'Green' },
  { value: '#722ed1', label: 'Purple' },
  { value: '#fa8c16', label: 'Orange' },
  { value: '#eb2f96', label: 'Pink' },
  { value: '#08979c', label: 'Cyan' },
];

interface CreateApplicationModalProps {
  open: boolean;
  onOk: () => void;
  onCancel: () => void;
  form: FormInstance;
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export default function CreateApplicationModal({
  open,
  onOk,
  onCancel,
  form,
  selectedColor,
  onColorChange,
}: CreateApplicationModalProps) {
  return (
    <Modal title="Create Application" open={open} onOk={onOk} onCancel={onCancel} okText="Create" width={520} destroyOnHide>
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item label="Name" name="name" rules={[{ required: true }]}>
          <Input placeholder="e.g. Project Tracker" />
        </Form.Item>
        <Form.Item label="Description" name="description" rules={[{ required: true }]}>
          <Input.TextArea rows={3} placeholder="Describe application..." />
        </Form.Item>
        <Form.Item label="Brand Color">
          <Flex gap={8} wrap="wrap">
            {brandColors.map((c) => (
              <div
                key={c.value}
                onClick={() => onColorChange(c.value)}
                style={{
                  width: 40,
                  height: 40,
                  background: c.value,
                  borderRadius: 10,
                  cursor: 'pointer',
                  border: selectedColor === c.value ? '3px solid #262626' : '3px solid transparent',
                  transition: 'all 0.2s',
                  boxShadow: selectedColor === c.value ? `0 2px 8px ${c.value}55` : 'none',
                }}
                title={c.label}
              />
            ))}
          </Flex>
        </Form.Item>
      </Form>
    </Modal>
  );
}

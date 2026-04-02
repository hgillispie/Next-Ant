"use client";

import React, { useState } from "react";
import {
  Card,
  Table,
  Button,
  Input,
  Flex,
  Tag,
  Modal,
  Form,
  Select,
  Drawer,
  Descriptions,
  Typography,
  Row,
  Col,
  Statistic,
  Divider,
  Popconfirm,
  message,
  Avatar,
  Space,
  theme,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  MailOutlined,
  PhoneOutlined,
  BankOutlined,
  UserOutlined,
  ExportOutlined,
  FilterOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

/**
 * Clients Page
 * Builder LLM: This page demonstrates Table with search/filter, Modal forms,
 * Drawer detail view, Popconfirm, Descriptions, Form, and message feedback.
 * Table uses scroll.x for horizontal responsiveness on small screens.
 * Card extra toolbar wraps on mobile via Flex wrap.
 */

interface Client {
  key: string;
  name: string;
  industry: string;
  contact: string;
  email: string;
  phone: string;
  status: string;
  engagements: number;
  revenue: string;
  since: string;
}

const initialClients: Client[] = [
  { key: "1", name: "Acme Corporation", industry: "Manufacturing", contact: "John Smith", email: "jsmith@acme.com", phone: "(312) 555-0101", status: "active", engagements: 5, revenue: "$4.2M", since: "2021" },
  { key: "2", name: "Globex Industries", industry: "Technology", contact: "Jane Doe", email: "jdoe@globex.com", phone: "(312) 555-0102", status: "active", engagements: 3, revenue: "$1.8M", since: "2022" },
  { key: "3", name: "Initech LLC", industry: "Financial Services", contact: "Bob Johnson", email: "bjohnson@initech.com", phone: "(312) 555-0103", status: "active", engagements: 7, revenue: "$6.5M", since: "2019" },
  { key: "4", name: "Umbrella Corp", industry: "Healthcare", contact: "Alice Williams", email: "awilliams@umbrella.com", phone: "(312) 555-0104", status: "inactive", engagements: 2, revenue: "$3.1M", since: "2023" },
  { key: "5", name: "Wayne Enterprises", industry: "Diversified", contact: "Bruce Wayne", email: "bwayne@wayne.com", phone: "(312) 555-0105", status: "active", engagements: 12, revenue: "$18.5M", since: "2018" },
  { key: "6", name: "Stark Industries", industry: "Technology", contact: "Pepper Potts", email: "ppotts@stark.com", phone: "(312) 555-0106", status: "prospect", engagements: 0, revenue: "$0", since: "2026" },
  { key: "7", name: "Oscorp", industry: "Biotech", contact: "Norman Osborn", email: "nosborn@oscorp.com", phone: "(312) 555-0107", status: "active", engagements: 4, revenue: "$5.7M", since: "2020" },
];

const statusColors: Record<string, string> = {
  active: "green",
  inactive: "default",
  prospect: "blue",
};

export default function ClientsPage() {
  const [clients] = useState<Client[]>(initialClients);
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [form] = Form.useForm();
  const { token } = theme.useToken();
  const [messageApi, contextHolder] = message.useMessage();

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchText.toLowerCase()) ||
      c.industry.toLowerCase().includes(searchText.toLowerCase()) ||
      c.contact.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: "Client",
      dataIndex: "name",
      key: "name",
      sorter: (a: Client, b: Client) => a.name.localeCompare(b.name),
      render: (name: string) => (
        <Flex align="center" gap="small">
          <Avatar style={{ backgroundColor: token.colorPrimary, flexShrink: 0 }} size="small">
            {name[0]}
          </Avatar>
          <Text strong style={{ whiteSpace: "nowrap" }}>{name}</Text>
        </Flex>
      ),
    },
    { title: "Industry", dataIndex: "industry", key: "industry", responsive: ["md" as const] },
    { title: "Contact", dataIndex: "contact", key: "contact", responsive: ["lg" as const] },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      filters: [
        { text: "Active", value: "active" },
        { text: "Inactive", value: "inactive" },
        { text: "Prospect", value: "prospect" },
      ],
      onFilter: (value: unknown, record: Client) => record.status === value,
      render: (status: string) => (
        <Tag color={statusColors[status]}>{status.toUpperCase()}</Tag>
      ),
    },
    { title: "Engagements", dataIndex: "engagements", key: "engagements", sorter: (a: Client, b: Client) => a.engagements - b.engagements, responsive: ["md" as const] },
    { title: "Revenue", dataIndex: "revenue", key: "revenue" },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: Client) => (
        <Flex gap={4}>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedClient(record);
              setDrawerOpen(true);
            }}
          />
          <Button type="text" icon={<EditOutlined />} />
          <Popconfirm
            title="Remove this client?"
            onConfirm={() => messageApi.success(`${record.name} removed`)}
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Flex>
      ),
    },
  ];

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      {contextHolder}

      {/* ── Header Stats ── */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic title="Total Clients" value={clients.length} prefix={<BankOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Active Clients"
              value={clients.filter((c) => c.status === "active").length}
              styles={{ content: { color: token.colorSuccess } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic title="Total Engagements" value={clients.reduce((sum, c) => sum + c.engagements, 0)} />
          </Card>
        </Col>
      </Row>

      {/* ── Table ── */}
      <Card
        title={<Title level={4} style={{ margin: 0 }}>Clients</Title>}
        extra={
          <Flex wrap="wrap" gap="small">
            <Input
              placeholder="Search clients..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 220 }}
              allowClear
            />
            <Button icon={<FilterOutlined />}>Filters</Button>
            <Button icon={<ExportOutlined />}>Export</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
              Add Client
            </Button>
          </Flex>
        }
      >
        <Table
          columns={columns}
          dataSource={filteredClients}
          pagination={{ pageSize: 5, showSizeChanger: true, showTotal: (total) => `${total} clients` }}
          size="middle"
          scroll={{ x: 600 }}
        />
      </Card>

      {/* ── Add Client Modal ── */}
      <Modal
        title="Add New Client"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => {
          form.validateFields().then((values) => {
            messageApi.success(`Client "${values.name}" added`);
            form.resetFields();
            setModalOpen(false);
          });
        }}
        okText="Add Client"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="Company Name" rules={[{ required: true }]}>
            <Input prefix={<BankOutlined />} placeholder="Enter company name" />
          </Form.Item>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item name="industry" label="Industry" rules={[{ required: true }]}>
                <Select
                  placeholder="Select industry"
                  options={[
                    { label: "Manufacturing", value: "Manufacturing" },
                    { label: "Technology", value: "Technology" },
                    { label: "Financial Services", value: "Financial Services" },
                    { label: "Healthcare", value: "Healthcare" },
                    { label: "Biotech", value: "Biotech" },
                    { label: "Diversified", value: "Diversified" },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="status" label="Status" initialValue="prospect">
                <Select
                  options={[
                    { label: "Active", value: "active" },
                    { label: "Prospect", value: "prospect" },
                    { label: "Inactive", value: "inactive" },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="contact" label="Primary Contact" rules={[{ required: true }]}>
            <Input prefix={<UserOutlined />} placeholder="Contact name" />
          </Form.Item>
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item name="email" label="Email" rules={[{ type: "email" }]}>
                <Input prefix={<MailOutlined />} placeholder="email@company.com" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="phone" label="Phone">
                <Input prefix={<PhoneOutlined />} placeholder="(312) 555-0000" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* ── Client Detail Drawer ── */}
      <Drawer
        title={selectedClient?.name ?? "Client Details"}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        size="large"
      >
        {selectedClient && (
          <Flex vertical gap="large" style={{ width: "100%" }}>
            <div style={{ textAlign: "center" }}>
              <Avatar size={64} style={{ backgroundColor: token.colorPrimary, fontSize: 28 }}>
                {selectedClient.name[0]}
              </Avatar>
              <Title level={4} style={{ marginTop: 12, marginBottom: 0 }}>
                {selectedClient.name}
              </Title>
              <Tag color={statusColors[selectedClient.status]} style={{ marginTop: 8 }}>
                {selectedClient.status.toUpperCase()}
              </Tag>
            </div>

            <Divider />

            <Descriptions column={{ xs: 1, sm: 1 }} size="small">
              <Descriptions.Item label="Industry">{selectedClient.industry}</Descriptions.Item>
              <Descriptions.Item label="Primary Contact">{selectedClient.contact}</Descriptions.Item>
              <Descriptions.Item label="Email">{selectedClient.email}</Descriptions.Item>
              <Descriptions.Item label="Phone">{selectedClient.phone}</Descriptions.Item>
              <Descriptions.Item label="Client Since">{selectedClient.since}</Descriptions.Item>
              <Descriptions.Item label="Total Engagements">{selectedClient.engagements}</Descriptions.Item>
              <Descriptions.Item label="Total Revenue">{selectedClient.revenue}</Descriptions.Item>
            </Descriptions>

            <Divider />

            <Flex gap="small" wrap="wrap">
              <Button type="primary" icon={<EditOutlined />}>
                Edit Client
              </Button>
              <Button icon={<MailOutlined />}>Send Email</Button>
            </Flex>
          </Flex>
        )}
      </Drawer>
    </Flex>
  );
}

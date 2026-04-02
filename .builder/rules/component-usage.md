# Ant Design Component Usage Guide for Builder.io

This document provides usage patterns, examples, and documentation links for every Ant Design component category used in this template. Use these as a reference when composing new pages or sections.

---

## Documentation Links

- **Ant Design Components**: https://ant.design/components/overview
- **Ant Design Icons**: https://ant.design/components/icon
- **Ant Design Theme/Tokens**: https://ant.design/docs/react/customize-theme
- **Recharts**: https://recharts.org/en-US/api

---

## Layout Components

### Layout (Sider + Header + Content + Footer)
Used in: `src/components/AppLayout.tsx`

```tsx
import { Layout, Menu } from "antd";
const { Header, Sider, Content, Footer } = Layout;

<Layout style={{ minHeight: "100vh" }}>
  <Sider collapsible breakpoint="lg">
    <Menu theme="dark" mode="inline" items={menuItems} />
  </Sider>
  <Layout>
    <Header style={{ background: "#fff", padding: "0 24px" }}>...</Header>
    <Content style={{ margin: 24 }}>{children}</Content>
    <Footer style={{ textAlign: "center" }}>Footer text</Footer>
  </Layout>
</Layout>
```

Docs: https://ant.design/components/layout

### Grid (Row + Col)
Used in: Every page

```tsx
import { Row, Col } from "antd";

<Row gutter={[16, 16]}>
  <Col xs={24} sm={12} md={8} lg={6}>
    <Card>Full on mobile, half on tablet, third on laptop, quarter on desktop</Card>
  </Col>
</Row>
```

Breakpoints: `xs` (<576px), `sm` (≥576px), `md` (≥768px), `lg` (≥992px), `xl` (≥1200px), `xxl` (≥1600px)

Docs: https://ant.design/components/grid

### Flex
Used in: All pages (replaces deprecated Space direction)

```tsx
import { Flex } from "antd";

// Vertical stack with gap
<Flex vertical gap="large" style={{ width: "100%" }}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>

// Horizontal with alignment
<Flex align="center" justify="space-between" wrap="wrap" gap="small">
  <div>Left</div>
  <div>Right</div>
</Flex>
```

Docs: https://ant.design/components/flex

---

## Data Display

### Card
Used in: Every page

```tsx
import { Card } from "antd";

// Basic
<Card title="Card Title" extra={<a href="#">More</a>}>
  Content
</Card>

// Small size with custom body styles
<Card size="small" styles={{ body: { padding: 0 } }}>
  Content
</Card>

// Hoverable with actions
<Card
  hoverable
  actions={[<EyeOutlined key="eye" />, <EditOutlined key="edit" />]}
>
  Content
</Card>
```

Docs: https://ant.design/components/card

### Table
Used in: Dashboard, Clients

```tsx
import { Table, Tag } from "antd";

const columns = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    title: "Status",
    dataIndex: "status",
    filters: [
      { text: "Active", value: "active" },
      { text: "Inactive", value: "inactive" },
    ],
    onFilter: (value, record) => record.status === value,
    render: (status) => <Tag color="green">{status}</Tag>,
  },
  {
    title: "Details",
    dataIndex: "details",
    responsive: ["md"],  // Hidden on mobile
  },
];

<Table
  columns={columns}
  dataSource={data}
  pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `${total} items` }}
  scroll={{ x: 600 }}  // ALWAYS include for mobile
  size="middle"
/>
```

Docs: https://ant.design/components/table

### Statistic
Used in: Dashboard, Clients

```tsx
import { Statistic } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";

<Statistic
  title="Revenue"
  value={27.6}
  precision={1}
  prefix={<ArrowUpOutlined />}
  suffix="M"
  styles={{ content: { color: token.colorSuccess } }}  // v6 API
/>
```

Docs: https://ant.design/components/statistic

### Descriptions
Used in: Clients (Drawer detail)

```tsx
import { Descriptions } from "antd";

<Descriptions column={{ xs: 1, sm: 2 }} size="small">
  <Descriptions.Item label="Name">John Doe</Descriptions.Item>
  <Descriptions.Item label="Email">john@example.com</Descriptions.Item>
</Descriptions>
```

Docs: https://ant.design/components/descriptions

### Tag
Used in: Dashboard, Clients, Reports

```tsx
import { Tag } from "antd";

<Tag color="green">ACTIVE</Tag>
<Tag color="processing">In Review</Tag>
<Tag color="default">Draft</Tag>
```

Docs: https://ant.design/components/tag

### Badge
Used in: Reports

```tsx
import { Badge } from "antd";

// Ribbon
<Badge.Ribbon text="Final" color="green">
  <Card>...</Card>
</Badge.Ribbon>

// Dot
<Badge dot><BellOutlined /></Badge>
```

Docs: https://ant.design/components/badge

### Timeline
Used in: Dashboard

```tsx
import { Timeline } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";

<Timeline
  items={[
    {
      icon: <CheckCircleOutlined style={{ color: "green" }} />,  // v6: "icon" not "dot"
      content: "Task completed",                                  // v6: "content" not "children"
    },
    {
      content: "Upcoming milestone",
    },
  ]}
/>
```

Docs: https://ant.design/components/timeline

### Progress
Used in: Reports

```tsx
import { Progress } from "antd";

<Progress percent={75} size="small" status="active" />
<Progress percent={100} size="small" status="success" />
```

Docs: https://ant.design/components/progress

### Avatar
Used throughout

```tsx
import { Avatar } from "antd";

<Avatar style={{ backgroundColor: token.colorPrimary }} icon={<UserOutlined />} />
<Avatar size="small" style={{ backgroundColor: "#1677ff" }}>S</Avatar>
```

Docs: https://ant.design/components/avatar

### Empty
Used in: Reports (no results)

```tsx
import { Empty } from "antd";

<Empty description="No reports match your filters" />
```

Docs: https://ant.design/components/empty

---

## Data Entry / Forms

### Form
Used in: Clients (Modal), Settings

```tsx
import { Form, Input, Select, Button } from "antd";

const [form] = Form.useForm();

<Form form={form} layout="vertical">
  <Form.Item name="name" label="Name" rules={[{ required: true, message: "Required" }]}>
    <Input placeholder="Enter name" />
  </Form.Item>
  <Form.Item name="type" label="Type">
    <Select options={[{ label: "Option A", value: "a" }]} />
  </Form.Item>
  <Form.Item>
    <Button type="primary" htmlType="submit">Submit</Button>
  </Form.Item>
</Form>
```

Docs: https://ant.design/components/form

### Input
```tsx
import { Input } from "antd";

<Input prefix={<SearchOutlined />} placeholder="Search..." allowClear />
<Input.Password placeholder="Password" />
<Input.TextArea rows={4} />
```

Docs: https://ant.design/components/input

### Select
```tsx
import { Select } from "antd";

<Select
  placeholder="Choose..."
  style={{ width: 200 }}
  options={[
    { label: "Option A", value: "a" },
    { label: "Option B", value: "b" },
  ]}
/>
```

Docs: https://ant.design/components/select

### Switch
Used in: Settings

```tsx
import { Switch } from "antd";

<Switch defaultChecked onChange={(checked) => console.log(checked)} />
```

Docs: https://ant.design/components/switch

### DatePicker
Used in: Reports

```tsx
import { DatePicker } from "antd";

<DatePicker />
<DatePicker.RangePicker />
```

Docs: https://ant.design/components/date-picker

### ColorPicker
Used in: Settings

```tsx
import { ColorPicker } from "antd";

<ColorPicker defaultValue="#1677ff" showText />
```

Docs: https://ant.design/components/color-picker

### Slider
Used in: Settings

```tsx
import { Slider } from "antd";

<Slider defaultValue={14} min={12} max={20} marks={{ 12: "12", 16: "16", 20: "20" }} />
```

Docs: https://ant.design/components/slider

### Upload
Used in: Settings

```tsx
import { Upload, Button } from "antd";
import { UploadOutlined } from "@ant-design/icons";

<Upload showUploadList={false}>
  <Button icon={<UploadOutlined />}>Upload File</Button>
</Upload>
```

Docs: https://ant.design/components/upload

### Radio
Used in: Settings

```tsx
import { Radio, Flex } from "antd";

<Radio.Group defaultValue="a">
  <Flex vertical gap="small">
    <Radio value="a">Option A</Radio>
    <Radio value="b">Option B</Radio>
  </Flex>
</Radio.Group>

// Button style
<Radio.Group defaultValue="light">
  <Radio.Button value="light">Light</Radio.Button>
  <Radio.Button value="dark">Dark</Radio.Button>
</Radio.Group>
```

Docs: https://ant.design/components/radio

---

## Navigation

### Menu
Used in: AppLayout sidebar

```tsx
import { Menu } from "antd";

<Menu
  theme="dark"
  mode="inline"
  selectedKeys={[currentPath]}
  items={[
    { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
    { key: "/reports", icon: <FileTextOutlined />, label: "Reports" },
  ]}
  onClick={({ key }) => router.push(key)}
/>
```

Docs: https://ant.design/components/menu

### Tabs
Used in: Settings

```tsx
import { Tabs } from "antd";

<Tabs
  tabPlacement="start"  // v6: "start" not "left"
  items={[
    { key: "1", label: "Tab 1", children: <div>Content 1</div> },
    { key: "2", label: "Tab 2", children: <div>Content 2</div> },
  ]}
/>
```

Docs: https://ant.design/components/tabs

### Segmented
Used in: Analytics, Reports

```tsx
import { Segmented } from "antd";

<Segmented options={["Grid", "List"]} value={view} onChange={setView} />
```

Docs: https://ant.design/components/segmented

### Dropdown
Used in: AppLayout (user menu), Reports (card actions)

```tsx
import { Dropdown, Button } from "antd";

<Dropdown menu={{ items: [{ key: "1", label: "Action" }] }}>
  <Button>Options</Button>
</Dropdown>
```

Docs: https://ant.design/components/dropdown

---

## Feedback

### Modal
Used in: Clients (Add form)

```tsx
import { Modal } from "antd";

<Modal
  title="Title"
  open={isOpen}
  onCancel={() => setOpen(false)}
  onOk={handleSubmit}
  okText="Confirm"
>
  Content
</Modal>
```

Docs: https://ant.design/components/modal

### Drawer
Used in: Clients (Detail view)

```tsx
import { Drawer } from "antd";

<Drawer
  title="Details"
  open={isOpen}
  onClose={() => setOpen(false)}
  size="large"  // v6: use "size" not "width"
>
  Content
</Drawer>
```

Docs: https://ant.design/components/drawer

### message
Used in: Clients, Settings

```tsx
import { message } from "antd";

const [messageApi, contextHolder] = message.useMessage();

// In JSX: {contextHolder}
messageApi.success("Saved!");
messageApi.error("Something went wrong");
```

Docs: https://ant.design/components/message

### Popconfirm
Used in: Clients (Delete action)

```tsx
import { Popconfirm, Button } from "antd";

<Popconfirm title="Are you sure?" onConfirm={handleDelete}>
  <Button danger>Delete</Button>
</Popconfirm>
```

Docs: https://ant.design/components/popconfirm

### Tooltip
Used in: Reports (action buttons)

```tsx
import { Tooltip } from "antd";

<Tooltip title="Click to preview">
  <Button icon={<EyeOutlined />} />
</Tooltip>
```

Docs: https://ant.design/components/tooltip

---

## Charts (Recharts)

All charts MUST be wrapped in `ResponsiveContainer`:

```tsx
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

// Line Chart
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="revenue" stroke="#1677ff" strokeWidth={2} />
  </LineChart>
</ResponsiveContainer>

// Bar Chart
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="value" fill="#1677ff" radius={[4, 4, 0, 0]} />
  </BarChart>
</ResponsiveContainer>

// Pie Chart (donut)
<ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
      {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
    </Pie>
    <Tooltip />
  </PieChart>
</ResponsiveContainer>

// Area Chart (stacked)
<ResponsiveContainer width="100%" height={300}>
  <AreaChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="quarter" />
    <YAxis />
    <Tooltip />
    <Area type="monotone" dataKey="value" stackId="1" fill="#1677ff" fillOpacity={0.3} />
  </AreaChart>
</ResponsiveContainer>
```

Docs: https://recharts.org/en-US/api

---

## Theme Tokens

Access the current theme tokens in any `"use client"` component:

```tsx
import { theme } from "antd";

const { token } = theme.useToken();

// Common tokens:
token.colorPrimary     // '#1677ff'
token.colorSuccess     // '#52c41a'
token.colorWarning     // '#faad14'
token.colorError       // '#ff4d4f'
token.colorTextSecondary
token.colorBorderSecondary
token.borderRadius     // 6
```

Customize in `src/components/AntdProvider.tsx`:

```tsx
const theme: ThemeConfig = {
  token: {
    colorPrimary: '#1677ff',
    borderRadius: 8,
    fontFamily: 'Inter, sans-serif',
  },
  components: {
    Button: { borderRadius: 4 },
    Card: { borderRadius: 8 },
  },
};
```

Docs: https://ant.design/docs/react/customize-theme

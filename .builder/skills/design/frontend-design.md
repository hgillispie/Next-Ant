---
name: frontend-design
description: Create production-grade frontend interfaces using the Ant Design system. Use this skill when the user asks to build web components, pages, or applications. Generates polished, cohesive code that follows Ant Design conventions while maintaining high design quality.
license: Complete terms in LICENSE.txt
---

This skill guides creation of production-grade frontend interfaces built on the **Ant Design 6** component library within a **Next.js 16 App Router** project. All output must use Ant's component APIs, design tokens, and layout system — never raw CSS for things Ant already handles.

The user provides frontend requirements: a component, page, application section, or interface to build. They may include context about the purpose, audience, or technical constraints.

## Design Thinking

Before coding, understand the context and commit to an aesthetic direction **within Ant Design's system**:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Ant Design supports a range of tones through its token system — authoritative & data-dense, clean & editorial, warm & approachable, or technical & utilitarian. Pick one and commit.
- **Constraints**: All components must be `"use client"` and use Ant Design components. Use Recharts for data visualization. Responsive via Row/Col grid with xs/sm/md/lg breakpoints.
- **Differentiation**: What makes this page feel intentional? Strong information hierarchy, purposeful use of whitespace, and thoughtful component composition are what separate good Ant Design work from generic dashboards.

**CRITICAL**: The quality of Ant Design work comes from **composition** — how you combine Cards, Flex, Descriptions, Statistic, Tag, Timeline, and other primitives into cohesive layouts. One well-structured Card with perfect information density beats five generic ones.

Then implement working code that is:
- Built entirely from `antd`, `@ant-design/icons`, and `recharts` components
- Responsive across all breakpoints (mobile-first via Col xs/sm/md/lg)
- Cohesive with Ant Design's visual language and spacing system
- Refined in information hierarchy, density, and component selection

## Ant Design Aesthetics Guidelines

### Typography
Ant Design uses its own type system. Work within it:
- **Use Ant's `Typography` component** — `Title` (levels 1-5), `Text`, `Paragraph`. Never use raw `<h1>` or `<p>` tags.
- **Hierarchy through levels**: `Title level={3}` for page headers, `level={4}` for section headers, `level={5}` for card sub-headers.
- **Text variants for emphasis**: `<Text strong>`, `<Text type="secondary">`, `<Text type="success">`, `<Text code>`.
- **Font customization via tokens only**: If the design requires a different font, set it in `AntdProvider.tsx` via `token.fontFamily` — never with raw CSS. Ant's default system font stack is clean and professional; only override with intention.

### Color & Theme
All color must flow through Ant Design's token system:
- **Access tokens at runtime**: `const { token } = theme.useToken()` — use `token.colorPrimary`, `token.colorSuccess`, `token.colorWarning`, `token.colorError`, `token.colorTextSecondary`, `token.colorBorderSecondary`, etc.
- **Never hardcode colors** that Ant provides as tokens. If you need `#1677ff`, use `token.colorPrimary` instead.
- **Tag colors** for status: `<Tag color="green">Active</Tag>`, `<Tag color="processing">In Review</Tag>`, `<Tag color="default">Draft</Tag>`.
- **Theme customization**: If the design calls for a custom palette, configure it in `src/components/AntdProvider.tsx` via `ConfigProvider theme={{ token: { colorPrimary: '...' } }}`.
- **Component-level theming**: Override individual component styles via `theme.components` — e.g., `components: { Card: { borderRadius: 12 } }`.

### Layout & Spatial Composition
Ant provides a complete layout system — use it:
- **Page-level**: `Flex vertical gap="large"` as the root wrapper for every page.
- **Grid**: `Row gutter={[16, 16]}` with `Col xs={24} sm={12} md={8} lg={6}` for responsive grids. Always include `xs={24}` for mobile.
- **Card composition**: Cards are the primary content container. Use `Card title`, `Card extra`, `Card size="small"`, `Card hoverable`, `Card actions`, and `styles={{ body: { padding: 0 } }}` for custom internal layouts.
- **Information density**: Ant excels at dense, readable layouts. Use `Descriptions`, `Statistic`, `Table`, and `Timeline` to pack information efficiently rather than spreading thin content across many cards.
- **Whitespace**: Controlled by Flex `gap` values (`"small"` = 8px, `"middle"` = 16px, `"large"` = 24px) and Row `gutter`. Let Ant's spacing system create rhythm.

### Data Display Composition
The richness of an Ant Design interface comes from combining these primitives:
- **Stat Cards**: `Card` > `Statistic` with `prefix` icons and `styles={{ content: { color } }}` for colored values. Pair with mini Recharts sparklines for context.
- **Tables**: Always include `scroll={{ x: 600 }}` for mobile. Use `responsive` column prop to hide columns on small screens. Add `filters`, `sorter`, and custom `render` functions for rich cells.
- **Detail Views**: `Drawer size="large"` with `Descriptions column={{ xs: 1, sm: 2 }}` for responsive detail panels.
- **Status Indicators**: Combine `Tag`, `Badge`, `Badge.Ribbon`, and `Progress` to show state. Use consistent color mapping across the page.
- **Timelines**: `Timeline items` with custom `icon` nodes and `content` text for activity feeds and milestone tracking.
- **Empty States**: Always handle zero-data with `<Empty description="..." />`.

### Motion & Interaction
Ant Design has built-in transitions. Enhance with:
- **Hover states**: `Card hoverable` for interactive cards. `Button type="text"` for subtle actions.
- **Feedback**: `message.useMessage()` for success/error toasts. `Popconfirm` for destructive actions. `Modal` for complex confirmations.
- **Loading**: `Spin`, `Skeleton`, and `Progress` for loading states.
- **Recharts animations**: Recharts animates by default — let it. Use `ResponsiveContainer` for fluid chart sizing.

### Charts (Recharts)
All charts must be inside `ResponsiveContainer width="100%" height={N}`:
- **Use Ant tokens for chart colors**: `stroke={token.colorPrimary}`, `fill={token.colorSuccess}`.
- **Chart types**: `LineChart`, `BarChart`, `AreaChart`, `PieChart` — choose based on data relationship, not novelty.
- **Always include**: `CartesianGrid strokeDasharray="3 3"`, `XAxis`, `YAxis`, `Tooltip`, and `Legend` where appropriate.
- **Donut charts**: `Pie` with `innerRadius` and `outerRadius` for modern donut style.
- **Stacked areas**: Use `stackId` prop on `Area` components for cumulative visualizations.

## What NOT To Do

- **Never use raw HTML elements** (`<div>`, `<h1>`, `<button>`, `<table>`) when Ant provides a component (`Card`, `Title`, `Button`, `Table`)
- **Never use inline CSS for layout** — use `Flex`, `Row`/`Col`, `Space` instead
- **Never hardcode colors** — use `token.*` from `theme.useToken()`
- **Never use deprecated v5 APIs** — see AGENTS.md for the full migration table (no `Space direction`, no `valueStyle`, no `items.children` on Timeline, no `List`, no `Drawer width`, no `Tabs tabPosition`)
- **Never forget mobile** — every `Col` needs `xs={24}`, every `Table` needs `scroll={{ x }}`, every toolbar needs `Flex wrap="wrap"`
- **Never create orphan styles** — if you need custom styling, use Ant's `styles` and `classNames` props on components, or add to the theme config
- **Never import from `antd/lib/...`** — always use top-level: `import { Button } from "antd"`

## Implementation Pattern

Every page follows this structure:
```tsx
"use client";

import React from "react";
import { Card, Typography, Flex, Row, Col, theme } from "antd";
import { SomeOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function PageName() {
  const { token } = theme.useToken();

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      <Flex justify="space-between" align="center" wrap="wrap" gap="small">
        <Title level={3} style={{ margin: 0 }}>Page Title</Title>
        {/* Action buttons */}
      </Flex>

      {/* Stat cards row */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>...</Card>
        </Col>
      </Row>

      {/* Main content */}
      <Card title="Section">
        {/* Table, form, chart, etc. */}
      </Card>

      {/* Secondary content */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}><Card>...</Card></Col>
        <Col xs={24} lg={12}><Card>...</Card></Col>
      </Row>
    </Flex>
  );
}
```

## Reference Files

- **Theme config**: `src/components/AntdProvider.tsx`
- **Layout shell**: `src/components/AppLayout.tsx`
- **Example pages**: `src/app/page.tsx` (dashboard), `src/app/analytics/page.tsx` (charts), `src/app/clients/page.tsx` (table+forms), `src/app/reports/page.tsx` (card grid+filters), `src/app/settings/page.tsx` (tabs+forms)
- **Component reference**: `.builder/component-usage.md`
- **Agent rules**: `AGENTS.md`

Remember: Great Ant Design work isn't about adding more — it's about choosing the right component for the job and composing them with intention. A `Descriptions` component with the right data is more powerful than a custom layout. A `Statistic` with a meaningful prefix icon communicates more than a styled number. Trust the system.

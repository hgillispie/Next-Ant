<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Stout Builder Fusion — Agent Instructions

> This is a Next.js 16 + Ant Design 6 + Recharts 3 starter template.
> Read this file before making any changes.

## Tech Stack

| Layer | Package | Version | Docs |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.x | `node_modules/next/dist/docs/` |
| UI Library | antd | 6.x | https://ant.design/components/overview |
| Icons | @ant-design/icons | 6.x | https://ant.design/components/icon |
| Charts | recharts | 3.x | https://recharts.org |
| Styling | Tailwind CSS 4 + Ant Design tokens | — | — |

## Critical: Ant Design v6 API Changes

Antd v6 has breaking changes from v5. **You MUST use the v6 APIs:**

| Deprecated (v5) | Use Instead (v6) |
|---|---|
| `Space direction="vertical"` | `Flex vertical` or `Space orientation="vertical"` |
| `Statistic valueStyle={...}` | `Statistic styles={{ content: {...} }}` |
| `Timeline items.children` | `Timeline items.content` |
| `Timeline items.dot` | `Timeline items.icon` |
| `List` component | `Flex` + manual items (List is deprecated) |
| `Drawer width={...}` | `Drawer size="default" \| "large"` |
| `Tabs tabPosition="left"` | `Tabs tabPlacement="start"` |
| `Tabs tabPosition="right"` | `Tabs tabPlacement="end"` |

### Prefer `Flex` over `Space`
```tsx
// ✅ Correct
<Flex vertical gap="large">...</Flex>
<Flex align="center" gap="middle">...</Flex>

// ❌ Avoid
<Space direction="vertical">...</Space>
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — wraps all pages with AntdProvider + AppLayout
│   ├── globals.css             # Minimal global styles (Tailwind + resets)
│   ├── page.tsx                # Dashboard — stats, sparklines, table, timeline
│   ├── analytics/page.tsx      # Recharts — line, bar, pie, area charts
│   ├── reports/page.tsx        # Reports — document list, filters, preview cards
│   ├── clients/page.tsx        # Table, search, Modal form, Drawer detail, Popconfirm
│   └── settings/page.tsx       # Tabs, Forms, Switch, Upload, ColorPicker, Slider, Radio
├── components/
│   ├── AntdProvider.tsx        # ConfigProvider + App wrapper — theme tokens live here
│   └── AppLayout.tsx           # Shared shell — collapsible Sider, sticky Header, Footer
```

## Adding a New Page

1. Create `src/app/<route-name>/page.tsx`
2. Mark it `"use client"` (required for any antd component usage)
3. Add a menu item in `src/components/AppLayout.tsx` → `sidebarItems` array
4. Use `Flex vertical gap="large"` as the root layout wrapper
5. Use `Row`/`Col` with responsive breakpoints: `xs={24} sm={12} md={8} lg={6}`

## Theme Customization

Edit `src/components/AntdProvider.tsx` to change the theme. Access tokens at runtime: `const { token } = theme.useToken();`

## Responsive Design Rules

1. **Grid**: Always use `xs`, `sm`, `md`, `lg` breakpoints on `Col`
2. **Tables**: Add `scroll={{ x: 600 }}` and use `responsive` column prop to hide columns on small screens
3. **Card toolbars**: Use `<Flex wrap="wrap" gap="small">` for action bars
4. **Sidebar**: Ant Layout Sider has `breakpoint="lg"` — auto-collapses below 992px

## Do NOT

- Use the deprecated `List` component — use `Flex vertical` with mapped items instead
- Use `Space direction="vertical"` — use `Flex vertical` instead
- Use `valueStyle` on Statistic — use `styles={{ content: {...} }}`
- Use `tabPosition` on Tabs — use `tabPlacement`
- Use `width` on Drawer — use `size`
- Use `items.children` or `items.dot` on Timeline — use `items.content` and `items.icon`
- Create components without `"use client"` directive if they use any antd component
- Forget `scroll={{ x }}` on Tables — they will break on mobile without it
- Import from `antd/lib/...` — always use top-level imports: `import { Button } from "antd"`

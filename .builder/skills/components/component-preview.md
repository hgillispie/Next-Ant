---
name: component-preview
description: Create or update a /component-preview route and sidebar nav item when the user asks to create a reusable component in src/components/. Use this skill when the user's intent is to build, make, or add a custom component.
license: Complete terms in LICENSE.txt
---

This skill activates whenever the user wants to create a reusable component — not edit an existing page, not inline an Ant Design built-in, but genuinely author a new shared component.

## Trigger Phrases

Activate this skill when the user says something like:
- "create a component"
- "make a component"
- "build a component"
- "add a reusable component"
- "write a [Name] component"

**Do NOT activate** for: editing existing pages, adding Ant Design built-in components inline on a page, or one-off page-level code that isn't meant to be reused.

---

## What to Do

When this skill activates, perform **all three steps** below — do not skip any.

---

### Step 1 — Build the Component

Create the component at `src/components/[ComponentName].tsx`.

Follow all conventions from `.builder/skills/design/frontend-design.md`:
- Use `"use client"` at the top
- Use only `antd`, `@ant-design/icons`, and `recharts` — no raw HTML elements, no hardcoded colors
- Accept props to control states (e.g., `loading`, `disabled`, `error`, `variant`) so states can be demonstrated on the preview page without mocking internals
- Use `theme.useToken()` for all color references
- Export as a default export

---

### Step 2 — Create or Update `/component-preview`

The preview page lives at `src/app/component-preview/page.tsx`. It is a **living component library** — components accumulate here as they are created.

#### If the file does not exist yet, create it with this skeleton:

```tsx
"use client";

import React from "react";
import { Card, Flex, Typography, theme } from "antd";
import { AppstoreOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

export default function ComponentPreviewPage() {
  const { token } = theme.useToken();

  return (
    <Flex vertical gap="large" style={{ width: "100%" }}>
      <Flex align="center" gap="small">
        <AppstoreOutlined style={{ fontSize: 24, color: token.colorPrimary }} />
        <Title level={3} style={{ margin: 0 }}>Component Preview</Title>
      </Flex>

      {/* Component sections are added below as components are created */}
    </Flex>
  );
}
```

#### For every new component (whether the file is new or existing), append a section:

```tsx
{/* ── ComponentName ──────────────────────────────── */}
<Card title="ComponentName" variant="outlined">
  <Flex wrap="wrap" gap="large" align="flex-start">

    {/* Render each meaningful state as a labeled variant */}
    <Flex vertical gap="small" align="center">
      <ComponentName {/* default props */} />
      <Text type="secondary">Default</Text>
    </Flex>

    <Flex vertical gap="small" align="center">
      <ComponentName loading />
      <Text type="secondary">Loading</Text>
    </Flex>

    <Flex vertical gap="small" align="center">
      <ComponentName disabled />
      <Text type="secondary">Disabled</Text>
    </Flex>

    {/* Add more states as relevant: error, empty, hover, active, etc. */}

  </Flex>
</Card>
```

**Rules for the preview section:**
- Show **all meaningful states** the component supports: default, loading, disabled, error, empty, active, selected, and any animation trigger states.
- Render states **live** — do not describe them in text. If an animation requires interaction, wrap the variant in a stateful sub-component (local `useState`) so it can be triggered by clicking.
- Use `<Text type="secondary">` captions below each variant to label what it represents.
- **Never remove or replace existing sections.** Only append. The page accumulates all components over time.
- Import the new component at the top of the file alongside any existing imports.

---

### Step 3 — Add the Sidebar Nav Item

File: `src/components/AppLayout.tsx`

The `sidebarItems` array (around line 29) defines the sidebar navigation. Add the Component Preview entry **above the Settings item**.

**Only add it if `{ key: "/component-preview" }` is not already present.**

```tsx
// Add this import if AppstoreOutlined is not already imported:
import { AppstoreOutlined } from "@ant-design/icons";

// In sidebarItems, insert before the Settings entry:
{
  key: "/component-preview",
  icon: <AppstoreOutlined />,
  label: "Component Preview",
},
```

The result should look like:
```tsx
const sidebarItems: MenuProps["items"] = [
  { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
  { key: "/analytics", icon: <BarChartOutlined />, label: "Analytics" },
  { key: "/reports", icon: <FileTextOutlined />, label: "Reports" },
  { key: "/clients", icon: <TeamOutlined />, label: "Clients" },
  // ... any other items ...
  { key: "/component-preview", icon: <AppstoreOutlined />, label: "Component Preview" },
  { key: "/settings", icon: <SettingOutlined />, label: "Settings" },
];
```

No other changes to `AppLayout.tsx` are needed — routing and active state are handled automatically via `usePathname()`.

---

## Reference Files

- **Layout shell** (sidebar nav): `src/components/AppLayout.tsx`
- **Preview page** (create/update): `src/app/component-preview/page.tsx`
- **Design conventions**: `.builder/skills/design/frontend-design.md`
- **Component usage patterns**: `.builder/rules/component-usage.md`
- **Existing components**: `src/components/`

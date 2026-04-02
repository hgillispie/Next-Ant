"use client";

import React from "react";
import { ConfigProvider, App } from "antd";

/**
 * Ant Design provider — pure default tokens, no customization.
 * Builder LLM: Add a `theme` prop to ConfigProvider to customize.
 * Docs: https://ant.design/docs/react/customize-theme
 */
export default function AntdProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConfigProvider>
      <App>{children}</App>
    </ConfigProvider>
  );
}

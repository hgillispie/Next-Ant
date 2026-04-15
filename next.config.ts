import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    'antd',
    '@ant-design/icons',
    '@ant-design/cssinjs',
    '@ant-design/colors',
    '@ant-design/x',
    'rc-util',
    'rc-pagination',
    'rc-picker',
    'rc-table',
    'rc-tree',
    'rc-select',
    'rc-cascader',
    'rc-input',
    'rc-input-number',
    'rc-menu',
    'rc-tooltip',
    'rc-trigger',
    'rc-overflow',
    'rc-field-form',
    'rc-checkbox',
    'rc-collapse',
    'rc-mentions',
    'rc-slider',
    'rc-upload',
    'rc-tabs',
  ],
};

export default nextConfig;

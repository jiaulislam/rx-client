import { ThemeConfig } from 'antd';

// ISP Billing Solution Brand Colors
export const BRAND_COLORS = {
  primary: '#1890ff',
  secondary: '#722ed1',
  success: '#52c41a',
  warning: '#faad14',
  error: '#ff4d4f',
  info: '#13c2c2',
  
  // ISP specific colors
  network: '#1f5f99',
  billing: '#f5a623',
  customer: '#7ed321',
  maintenance: '#d0021b',
  
  // Neutral colors
  textPrimary: '#262626',
  textSecondary: '#595959',
  textDisabled: '#bfbfbf',
  background: '#ffffff',
  backgroundSecondary: '#fafafa',
  border: '#d9d9d9',
  borderLight: '#f0f0f0',
} as const;

export const LIGHT_THEME: ThemeConfig = {
  token: {
    colorPrimary: BRAND_COLORS.primary,
    colorSuccess: BRAND_COLORS.success,
    colorWarning: BRAND_COLORS.warning,
    colorError: BRAND_COLORS.error,
    colorInfo: BRAND_COLORS.info,
    
    // Layout
    borderRadius: 6,
    wireframe: false,
    
    // Typography
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 14,
    fontSizeHeading1: 38,
    fontSizeHeading2: 30,
    fontSizeHeading3: 24,
    fontSizeHeading4: 20,
    fontSizeHeading5: 16,
    
    // Spacing
    paddingXS: 8,
    paddingSM: 12,
    padding: 16,
    paddingMD: 20,
    paddingLG: 24,
    paddingXL: 32,
    
    // Colors
    colorBgContainer: BRAND_COLORS.background,
    colorBgElevated: BRAND_COLORS.background,
    colorBgLayout: BRAND_COLORS.backgroundSecondary,
    colorBgSpotlight: BRAND_COLORS.backgroundSecondary,
    colorBorder: BRAND_COLORS.border,
    colorBorderSecondary: BRAND_COLORS.borderLight,
    colorText: BRAND_COLORS.textPrimary,
    colorTextSecondary: BRAND_COLORS.textSecondary,
    colorTextDisabled: BRAND_COLORS.textDisabled,
    
    // Box shadows
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02)',
    boxShadowSecondary: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
  components: {
    Layout: {
      headerBg: BRAND_COLORS.background,
      headerHeight: 64,
      headerPadding: '0 24px',
      siderBg: BRAND_COLORS.background,
      bodyBg: BRAND_COLORS.backgroundSecondary,
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: '#e6f4ff',
      itemSelectedColor: BRAND_COLORS.primary,
      itemHoverBg: '#f5f5f5',
      iconSize: 16,
    },
    Card: {
      paddingLG: 24,
      borderRadiusLG: 8,
    },
    Button: {
      borderRadius: 6,
      paddingContentHorizontal: 16,
    },
    Table: {
      headerBg: BRAND_COLORS.backgroundSecondary,
      borderColor: BRAND_COLORS.borderLight,
      rowHoverBg: '#fafafa',
    },
    Form: {
      labelFontSize: 14,
      labelColor: BRAND_COLORS.textPrimary,
      itemMarginBottom: 16,
    },
    Input: {
      borderRadius: 6,
      paddingBlock: 8,
      paddingInline: 12,
    },
    Select: {
      borderRadius: 6,
    },
    DatePicker: {
      borderRadius: 6,
    },
  },
};

export const DARK_THEME: ThemeConfig = {
  ...LIGHT_THEME,
  token: {
    ...LIGHT_THEME.token,
    colorBgContainer: '#1f1f1f',
    colorBgElevated: '#262626',
    colorBgLayout: '#141414',
    colorBgSpotlight: '#262626',
    colorBorder: '#434343',
    colorBorderSecondary: '#303030',
    colorText: '#ffffff',
    colorTextSecondary: '#a6a6a6',
    colorTextDisabled: '#5c5c5c',
  },
  components: {
    ...LIGHT_THEME.components,
    Layout: {
      ...LIGHT_THEME.components?.Layout,
      headerBg: '#1f1f1f',
      siderBg: '#1f1f1f',
      bodyBg: '#141414',
    },
    Menu: {
      ...LIGHT_THEME.components?.Menu,
      itemSelectedBg: '#111b26',
      itemHoverBg: '#262626',
    },
    Table: {
      ...LIGHT_THEME.components?.Table,
      headerBg: '#262626',
      borderColor: '#303030',
      rowHoverBg: '#262626',
    },
  },
};

export const ISP_THEME_COLORS = {
  network: {
    primary: BRAND_COLORS.network,
    light: '#e6f2ff',
    dark: '#0d3a5c',
  },
  billing: {
    primary: BRAND_COLORS.billing,
    light: '#fff8e6',
    dark: '#b8790a',
  },
  customer: {
    primary: BRAND_COLORS.customer,
    light: '#f0ffed',
    dark: '#5ba015',
  },
  maintenance: {
    primary: BRAND_COLORS.maintenance,
    light: '#ffebeb',
    dark: '#9e0112',
  },
} as const;
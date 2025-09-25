'use client';

import React from 'react';
import { Layout, Menu } from 'antd';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  WifiOutlined,
  FileTextOutlined,
  SettingOutlined,
  CustomerServiceOutlined,
  TeamOutlined,
  CreditCardOutlined,
  GlobalOutlined,
  LineChartOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { cn } from '@/utils';
import { ROUTES } from '@/constants';
import Image from 'next/image';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  className?: string;
}

export function Sidebar({ collapsed, className }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      key: ROUTES.DASHBOARD,
      icon: <DashboardOutlined />,
      label: <Link href={ROUTES.DASHBOARD}>Dashboard</Link>,
    },
    {
      key: 'customers',
      icon: <TeamOutlined />,
      label: 'Customer Management',
      children: [
        {
          key: ROUTES.CUSTOMERS,
          icon: <UserOutlined />,
          label: <Link href={ROUTES.CUSTOMERS}>All Customers</Link>,
        },
        {
          key: ROUTES.ADD_CUSTOMER,
          icon: <UserOutlined />,
          label: <Link href={ROUTES.ADD_CUSTOMER}>Add Customer</Link>,
        },
      ],
    },
    {
      key: 'billing',
      icon: <DollarOutlined />,
      label: 'Billing Management',
      children: [
        {
          key: ROUTES.BILLING,
          icon: <DollarOutlined />,
          label: <Link href={ROUTES.BILLING}>Overview</Link>,
        },
        {
          key: ROUTES.INVOICES,
          icon: <FileTextOutlined />,
          label: <Link href={ROUTES.INVOICES}>Invoices</Link>,
        },
        {
          key: ROUTES.PAYMENTS,
          icon: <CreditCardOutlined />,
          label: <Link href={ROUTES.PAYMENTS}>Payments</Link>,
        },
        {
          key: ROUTES.PACKAGES,
          icon: <WifiOutlined />,
          label: <Link href={ROUTES.PACKAGES}>Packages</Link>,
        },
      ],
    },
    {
      key: 'network',
      icon: <WifiOutlined />,
      label: 'Network Management',
      children: [
        {
          key: ROUTES.NETWORK,
          icon: <WifiOutlined />,
          label: <Link href={ROUTES.NETWORK}>Overview</Link>,
        },
        {
          key: ROUTES.DEVICES,
          icon: <GlobalOutlined />,
          label: <Link href={ROUTES.DEVICES}>Devices</Link>,
        },
        {
          key: ROUTES.CONNECTIONS,
          icon: <WifiOutlined />,
          label: <Link href={ROUTES.CONNECTIONS}>Connections</Link>,
        },
        {
          key: ROUTES.BANDWIDTH,
          icon: <LineChartOutlined />,
          label: <Link href={ROUTES.BANDWIDTH}>Bandwidth</Link>,
        },
      ],
    },
    {
      key: 'reports',
      icon: <LineChartOutlined />,
      label: 'Reports',
      children: [
        {
          key: ROUTES.REPORTS,
          icon: <LineChartOutlined />,
          label: <Link href={ROUTES.REPORTS}>Overview</Link>,
        },
        {
          key: ROUTES.FINANCIAL_REPORTS,
          icon: <DollarOutlined />,
          label: <Link href={ROUTES.FINANCIAL_REPORTS}>Financial</Link>,
        },
        {
          key: ROUTES.USAGE_REPORTS,
          icon: <WifiOutlined />,
          label: <Link href={ROUTES.USAGE_REPORTS}>Usage</Link>,
        },
        {
          key: ROUTES.CUSTOMER_REPORTS,
          icon: <UserOutlined />,
          label: <Link href={ROUTES.CUSTOMER_REPORTS}>Customers</Link>,
        },
      ],
    },
    {
      key: 'support',
      icon: <CustomerServiceOutlined />,
      label: 'Support',
      children: [
        {
          key: ROUTES.SUPPORT,
          icon: <CustomerServiceOutlined />,
          label: <Link href={ROUTES.SUPPORT}>Overview</Link>,
        },
        {
          key: ROUTES.TICKETS,
          icon: <FileTextOutlined />,
          label: <Link href={ROUTES.TICKETS}>Tickets</Link>,
        },
        {
          key: ROUTES.MAINTENANCE,
          icon: <ToolOutlined />,
          label: <Link href={ROUTES.MAINTENANCE}>Maintenance</Link>,
        },
      ],
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      children: [
        {
          key: ROUTES.PROFILE,
          icon: <UserOutlined />,
          label: <Link href={ROUTES.PROFILE}>Profile</Link>,
        },
        {
          key: ROUTES.SYSTEM_SETTINGS,
          icon: <SettingOutlined />,
          label: <Link href={ROUTES.SYSTEM_SETTINGS}>System</Link>,
        },
        {
          key: ROUTES.USER_MANAGEMENT,
          icon: <TeamOutlined />,
          label: <Link href={ROUTES.USER_MANAGEMENT}>Users</Link>,
        },
      ],
    },
  ];

  // Get current selected keys and open keys based on pathname
  const getSelectedKeys = () => {
    return [pathname];
  };

  const getOpenKeys = () => {
    const openKeys: string[] = [];
    
    if (pathname.startsWith('/dashboard/customers')) {
      openKeys.push('customers');
    }
    if (pathname.startsWith('/dashboard/billing')) {
      openKeys.push('billing');
    }
    if (pathname.startsWith('/dashboard/network')) {
      openKeys.push('network');
    }
    if (pathname.startsWith('/dashboard/reports')) {
      openKeys.push('reports');
    }
    if (pathname.startsWith('/dashboard/support')) {
      openKeys.push('support');
    }
    if (pathname.startsWith('/settings')) {
      openKeys.push('settings');
    }
    
    return openKeys;
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      className={cn(
        'bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700',
        className
      )}
      width={256}
      collapsedWidth={80}
    >
      <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-700 px-4">
        {collapsed ? (
          <div className="flex items-center justify-center">
            <Image 
              src="/cat.svg" 
              alt="RX Logo" 
              width={72}
              height={72}
              style={{ width: '72px', height: 'auto' }}
            />
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Image 
              src="/cat.svg" 
              alt="RX Logo" 
              width={64}
              height={64}
              style={{ width: '64px', height: 'auto' }}
            />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">rx</span>
          </div>
        )}
      </div>
      
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={getSelectedKeys()}
        defaultOpenKeys={getOpenKeys()}
        items={menuItems}
        className="border-r-0 bg-transparent"
        style={{ height: 'calc(100vh - 64px)', borderRight: 0 }}
      />
    </Sider>
  );
}
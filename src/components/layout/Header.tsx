'use client';

import React, { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Space, Typography, Badge } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  SunOutlined,
  MoonOutlined,
} from '@ant-design/icons';
import { useTheme } from '@/components/providers/ThemeProvider';
import { cn } from '@/utils';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
  className?: string;
}

export function Header({ collapsed, onToggle, className }: HeaderProps) {
  const { isDark, toggleTheme } = useTheme();
  const [notifications] = useState(3); // Mock notification count

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
    },
  ];

  const handleUserMenuClick = ({ key }: { key: string }) => {
    switch (key) {
      case 'profile':
        // Handle profile navigation
        break;
      case 'settings':
        // Handle settings navigation
        break;
      case 'logout':
        // Handle logout
        break;
    }
  };

  return (
    <AntHeader
      className={cn(
        'flex items-center justify-between px-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700',
        className
      )}
      style={{ padding: 0, height: 64 }}
    >
      <div className="flex items-center">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-12 h-12 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </button>
        
        <div className="ml-4">
          <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            ISP Billing Dashboard
          </Text>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          {isDark ? <SunOutlined /> : <MoonOutlined />}
        </button>

        {/* Notifications */}
        <button className="flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors relative">
          <BellOutlined />
          {notifications > 0 && (
            <Badge
              count={notifications}
              size="small"
              className="absolute -top-1 -right-1"
            />
          )}
        </button>

        {/* User Menu */}
        <Dropdown
          menu={{
            items: userMenuItems,
            onClick: handleUserMenuClick,
          }}
          trigger={['click']}
          placement="bottomRight"
        >
          <div className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors">
            <Avatar size="small" icon={<UserOutlined />} />
            <Space>
              <Text className="text-sm font-medium text-gray-900 dark:text-gray-100">
                John Doe
              </Text>
            </Space>
          </div>
        </Dropdown>
      </div>
    </AntHeader>
  );
}
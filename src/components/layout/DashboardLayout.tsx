'use client';

import React, { useState } from 'react';
import { Layout } from 'antd';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { cn } from '@/utils';

const { Content } = Layout;

interface DashboardLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className={cn('min-h-screen', className)}>
      <Sidebar collapsed={collapsed} />
      <Layout>
        <Header collapsed={collapsed} onToggle={handleToggle} />
        <Content
          className="m-6 p-6 bg-white dark:bg-gradient-to-br dark:from-neutral-800 dark:to-slate-700 rounded-lg shadow-sm"
          style={{
            minHeight: 'calc(100vh - 64px - 48px)', // Full height minus header and margins
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
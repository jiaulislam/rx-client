import React from 'react';
import { Badge as AntBadge, BadgeProps } from 'antd';
import { cn } from '@/utils';

interface CustomBadgeProps extends BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  pulse?: boolean;
}

export function Badge({ 
  className,
  variant = 'default',
  pulse = false,
  children,
  color,
  ...props 
}: CustomBadgeProps) {
  const getVariantColor = () => {
    if (color) return color;
    
    switch (variant) {
      case 'success':
        return '#52c41a';
      case 'warning':
        return '#faad14';
      case 'error':
        return '#ff4d4f';
      case 'info':
        return '#1890ff';
      default:
        return undefined;
    }
  };

  return (
    <AntBadge
      className={cn(
        {
          'animate-pulse': pulse,
        },
        className
      )}
      color={getVariantColor()}
      {...props}
    >
      {children}
    </AntBadge>
  );
}
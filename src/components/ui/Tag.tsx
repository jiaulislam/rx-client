import React from 'react';
import { Tag as AntTag, TagProps } from 'antd';
import { cn, getStatusColor } from '@/utils';

interface CustomTagProps extends TagProps {
  variant?: 'default' | 'outlined' | 'filled';
  status?: string;
  size?: 'small' | 'default' | 'large';
}

export function Tag({ 
  className,
  variant = 'default',
  status,
  size = 'default',
  color,
  children,
  ...props 
}: CustomTagProps) {
  const getTagColor = () => {
    if (color) return color;
    if (status) return getStatusColor(status);
    return undefined;
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'text-xs px-2 py-0.5';
      case 'large':
        return 'text-base px-4 py-1.5';
      default:
        return 'text-sm px-3 py-1';
    }
  };

  return (
    <AntTag
      className={cn(
        'transition-all duration-200 font-medium border-0 rounded-full',
        getSizeClass(),
        {
          'bg-opacity-10 text-current': variant === 'outlined',
          'shadow-sm': variant === 'filled',
        },
        className
      )}
      color={getTagColor()}
      {...props}
    >
      {children}
    </AntTag>
  );
}
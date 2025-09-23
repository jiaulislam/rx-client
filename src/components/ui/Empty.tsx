import React from 'react';
import { Empty as AntEmpty, EmptyProps } from 'antd';
import { Button } from './Button';
import { cn } from '@/utils';

interface CustomEmptyProps extends EmptyProps {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  size?: 'small' | 'default' | 'large';
}

export function Empty({ 
  className,
  title = 'No data',
  subtitle,
  actionLabel,
  onAction,
  size = 'default',
  description,
  children,
  ...props 
}: CustomEmptyProps) {
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'py-8';
      case 'large':
        return 'py-20';
      default:
        return 'py-12';
    }
  };

  const customDescription = description || (
    <div className="text-center">
      <div className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
        {title}
      </div>
      {subtitle && (
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {subtitle}
        </div>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} size="large">
          {actionLabel}
        </Button>
      )}
    </div>
  );

  return (
    <div className={cn('flex items-center justify-center', getSizeClass(), className)}>
      <AntEmpty
        description={customDescription}
        {...props}
      >
        {children}
      </AntEmpty>
    </div>
  );
}
import React from 'react';
import { Button as AntButton, ButtonProps } from 'antd';
import { cn } from '@/utils';

interface CustomButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
  fullWidth?: boolean;
}

export function Button({ 
  className, 
  variant = 'primary',
  fullWidth = false,
  children, 
  ...props 
}: CustomButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200 hover:border-gray-400';
      case 'success':
        return 'bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600';
      case 'warning':
        return 'bg-yellow-500 text-white border-yellow-500 hover:bg-yellow-600 hover:border-yellow-600';
      case 'danger':
        return 'bg-red-500 text-white border-red-500 hover:bg-red-600 hover:border-red-600';
      case 'ghost':
        return 'bg-transparent text-blue-500 border-blue-500 hover:bg-blue-50 hover:text-blue-600';
      default:
        return '';
    }
  };

  return (
    <AntButton
      className={cn(
        'transition-all duration-200 font-medium',
        {
          'w-full': fullWidth,
        },
        variant !== 'primary' && getVariantStyles(),
        className
      )}
      type={variant === 'primary' ? 'primary' : 'default'}
      {...props}
    >
      {children}
    </AntButton>
  );
}
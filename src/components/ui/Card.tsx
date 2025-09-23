import React from 'react';
import { Card as AntCard, CardProps } from 'antd';
import { cn } from '@/utils';

interface CustomCardProps extends CardProps {
  noPadding?: boolean;
  gradient?: boolean;
  elevated?: boolean;
}

export function Card({ 
  className, 
  noPadding = false, 
  gradient = false,
  elevated = false,
  children, 
  ...props 
}: CustomCardProps) {
  return (
    <AntCard
      className={cn(
        'transition-all duration-200',
        {
          '!p-0': noPadding,
          'bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900': gradient,
          'shadow-lg hover:shadow-xl': elevated,
        },
        className
      )}
      {...props}
    >
      {children}
    </AntCard>
  );
}
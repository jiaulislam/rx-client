import React from 'react';
import { Spin as AntSpin, SpinProps } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { cn } from '@/utils';

interface CustomSpinProps extends SpinProps {
  fullScreen?: boolean;
  overlay?: boolean;
}

export function Spin({ 
  className,
  fullScreen = false,
  overlay = false,
  spinning = true,
  children,
  indicator,
  ...props 
}: CustomSpinProps) {
  const customIndicator = indicator || (
    <LoadingOutlined 
      style={{ fontSize: 24 }} 
      spin 
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80">
        <AntSpin 
          indicator={customIndicator}
          spinning={spinning}
          {...props}
        />
      </div>
    );
  }

  if (overlay && children) {
    return (
      <div className="relative">
        {children}
        {spinning && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-60 dark:bg-gray-900 dark:bg-opacity-60">
            <AntSpin 
              indicator={customIndicator}
              spinning={spinning}
              {...props}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <AntSpin
      className={cn('w-full', className)}
      indicator={customIndicator}
      spinning={spinning}
      {...props}
    >
      {children}
    </AntSpin>
  );
}
import React from 'react';
import { Avatar as AntAvatar, AvatarProps } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { cn, getInitials, stringToColor } from '@/utils';

interface CustomAvatarProps extends AvatarProps {
  name?: string;
  status?: 'online' | 'offline' | 'away' | 'busy';
  showStatus?: boolean;
  colorFromName?: boolean;
}

export function Avatar({ 
  className,
  name,
  status,
  showStatus = false,
  colorFromName = true,
  src,
  children,
  style,
  ...props 
}: CustomAvatarProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'offline':
        return 'bg-gray-400';
      case 'away':
        return 'bg-yellow-500';
      case 'busy':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  const avatarStyle = colorFromName && name && !src ? {
    backgroundColor: stringToColor(name),
    ...style,
  } : style;

  const displayName = name ? getInitials(name) : children;

  return (
    <div className="relative inline-block">
      <AntAvatar
        className={cn('transition-all duration-200', className)}
        src={src}
        style={avatarStyle}
        icon={!src && !name && !children ? <UserOutlined /> : undefined}
        {...props}
      >
        {!src && displayName}
      </AntAvatar>
      
      {showStatus && status && (
        <span 
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white',
            getStatusColor()
          )}
        />
      )}
    </div>
  );
}
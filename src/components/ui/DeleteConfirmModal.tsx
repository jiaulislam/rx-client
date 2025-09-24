'use client';

import React from 'react';
import { Modal, Button, Space } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

interface DeleteConfirmModalProps {
  open: boolean;
  title: string;
  content: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  confirmText?: string;
  cancelText?: string;
}

export function DeleteConfirmModal({
  open,
  title,
  content,
  onConfirm,
  onCancel,
  loading = false,
  confirmText = 'Delete',
  cancelText = 'Cancel',
}: DeleteConfirmModalProps) {
  return (
    <Modal
      title={
        <div className="flex items-center space-x-2">
          <ExclamationCircleOutlined className="text-red-500" />
          <span>{title}</span>
        </div>
      }
      open={open}
      onCancel={onCancel}
      footer={
        <Space>
          <Button size="large" onClick={onCancel}>
            {cancelText}
          </Button>
          <Button
            type="primary"
            danger
            size="large"
            loading={loading}
            onClick={onConfirm}
          >
            {confirmText}
          </Button>
        </Space>
      }
      centered
      width={400}
    >
      <div className="py-4">
        <p className="text-gray-600 dark:text-gray-300 mb-0">
          {content}
        </p>
      </div>
    </Modal>
  );
}

export default DeleteConfirmModal;
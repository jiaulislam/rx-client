'use client';

import React, { useState, useCallback } from 'react';
import { Button, Card, Typography, Space, Modal, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { DashboardLayout } from '@/components/layout';
import { ApiDataTable } from '@/components/ui/ApiDataTable';
import { UserForm } from '@/components/forms/UserForm';
import { DeleteConfirmModal } from '@/components/ui/DeleteConfirmModal';
import { APP_CONSTANTS } from '@/constants';
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser, useExportUsers } from '@/hooks/useUsers';
import { useListPage } from '@/hooks/useListPage';
import type { User, TableColumn } from '@/types';
import type { UserListParams } from '@/services/userService';

const { Title, Paragraph } = Typography;
const { Option } = Select;

export default function UsersPage() {
  // State management with URL synchronization
  const listPage = useListPage<UserListParams>({
    defaultParams: {
      page: 1,
      pageSize: 10,
    },
  });

  // React Query hooks
  const { data: usersData, isLoading, refetch } = useUsers(listPage.params);
  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser();
  const deleteUserMutation = useDeleteUser();
  const exportUsersMutation = useExportUsers();

  // Local state for modals
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');

  // Handlers
  const handleCreateUser = useCallback(() => {
    setModalMode('create');
    setSelectedUser(null);
    setIsModalOpen(true);
  }, []);

  const handleEditUser = useCallback((user: User) => {
    setModalMode('edit');
    setSelectedUser(user);
    setIsModalOpen(true);
  }, []);

  const handleDeleteUser = useCallback((user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setSelectedUser(null);
  }, []);

  const handleFormSubmit = useCallback(async (userData: any) => {
    try {
      if (modalMode === 'create') {
        await createUserMutation.mutateAsync(userData);
      } else if (selectedUser) {
        await updateUserMutation.mutateAsync({
          id: selectedUser.id,
          ...userData,
        });
      }
      handleModalClose();
    } catch (error) {
      // Error handling is done in the mutation hooks
    }
  }, [modalMode, selectedUser, createUserMutation, updateUserMutation, handleModalClose]);

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedUser) return;
    
    try {
      await deleteUserMutation.mutateAsync(selectedUser.id);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      // Error handling is done in the mutation hook
    }
  }, [selectedUser, deleteUserMutation]);

  const handleExport = useCallback(() => {
    exportUsersMutation.mutate({
      params: listPage.params,
      format: 'csv',
    });
  }, [exportUsersMutation, listPage.params]);

  const handleParamsChange = useCallback((newParams: Partial<UserListParams>) => {
    listPage.mergeParams(newParams);
  }, [listPage]);

  // Table columns definition
  const columns: TableColumn<User>[] = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: true,
      width: 200,
      render: (name: string, record: User) => (
        <div className="flex items-center space-x-2">
          <UserOutlined className="text-gray-400" />
          <div>
            <div className="font-medium">{name}</div>
            <div className="text-sm text-gray-500">{record.email}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      sorter: false,
      width: 120,
      filters: Object.values(APP_CONSTANTS.USER_ROLES).map(role => ({
        text: role.charAt(0).toUpperCase() + role.slice(1),
        value: role,
      })),
      render: (role: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          role === 'admin' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
          role === 'manager' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
          role === 'operator' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }`}>
          {role.charAt(0).toUpperCase() + role.slice(1)}
        </span>
      ),
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      sorter: false,
      width: 120,
      filters: ['IT', 'Finance', 'Operations', 'Support'].map(dept => ({
        text: dept,
        value: dept,
      })),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      sorter: true,
      width: 100,
      filters: Object.values(APP_CONSTANTS.STATUS).map(status => ({
        text: status.charAt(0).toUpperCase() + status.slice(1),
        value: status,
      })),
      render: (status: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
          status === 'inactive' ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200' :
          status === 'suspended' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
          'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
        }`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      width: 130,
    },
    {
      title: 'Last Login',
      dataIndex: 'lastLoginAt',
      key: 'lastLoginAt',
      sorter: true,
      width: 120,
      render: (date: string) => date ? new Date(date).toLocaleDateString() : 'Never',
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record: User) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditUser(record)}
            className="text-blue-600 hover:text-blue-800"
          />
          <Button
            type="text"
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteUser(record)}
            className="text-red-600 hover:text-red-800"
            disabled={record.role === 'admin'} // Prevent deleting admin users
          />
        </Space>
      ),
    },
  ];

  // Custom filters component
  // const customFilters = (
  //   <Space>
  //     <Select
  //       mode="multiple"
  //       placeholder="Filter by Role"
  //       value={Array.isArray(listPage.params.role) ? listPage.params.role : (listPage.params.role ? [listPage.params.role] : [])}
  //       onChange={(values) => handleParamsChange({ role: values?.length ? values : undefined })}
  //       allowClear
  //       style={{ width: 180 }}
  //     >
  //       {Object.values(APP_CONSTANTS.USER_ROLES).map(role => (
  //         <Option key={role} value={role}>
  //           {role.charAt(0).toUpperCase() + role.slice(1)}
  //         </Option>
  //       ))}
  //     </Select>
      
  //     <Select
  //       mode="multiple"
  //       placeholder="Filter by Status"
  //       value={Array.isArray(listPage.params.status) ? listPage.params.status : (listPage.params.status ? [listPage.params.status] : [])}
  //       onChange={(values) => handleParamsChange({ status: values?.length ? values : undefined })}
  //       allowClear
  //       style={{ width: 180 }}
  //     >
  //       {Object.values(APP_CONSTANTS.STATUS).map(status => (
  //         <Option key={status} value={status}>
  //           {status.charAt(0).toUpperCase() + status.slice(1)}
  //         </Option>
  //       ))}
  //     </Select>
  //   </Space>
  // );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-start">
          <div>
            <Title level={2} className="!mb-2">
              <UserOutlined className="mr-2 text-blue-500" />
              User Management
            </Title>
            <Paragraph className="text-gray-600 dark:text-gray-400 !mb-0">
              Manage system users, roles, and permissions
            </Paragraph>
          </div>
          
          <Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateUser}
              loading={createUserMutation.isPending}
            >
              Add User
            </Button>
          </Space>
        </div>

        {/* Data Table */}
        <Card>
          <ApiDataTable<User, UserListParams>
            data={usersData}
            loading={isLoading}
            columns={columns}
            params={listPage.params}
            onParamsChange={handleParamsChange}
            searchable
            searchPlaceholder="Search users by name, email, or department..."
            exportable
            onExport={handleExport}
            onRefresh={refetch}
            // customFilters={customFilters}
          />
        </Card>

        {/* User Form Modal */}
        <Modal
          title={modalMode === 'create' ? 'Create New User' : 'Edit User'}
          open={isModalOpen}
          onCancel={handleModalClose}
          footer={null}
          width={600}
          destroyOnHidden
        >
          <UserForm
            user={selectedUser}
            onSubmit={handleFormSubmit}
            onCancel={handleModalClose}
            loading={createUserMutation.isPending || updateUserMutation.isPending}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <DeleteConfirmModal
          open={isDeleteModalOpen}
          title="Delete User"
          content={`Are you sure you want to delete user "${selectedUser?.name}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setIsDeleteModalOpen(false);
            setSelectedUser(null);
          }}
          loading={deleteUserMutation.isPending}
        />
      </div>
    </DashboardLayout>
  );
}
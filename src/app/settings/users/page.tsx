'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Button, Card, Typography, Space, Modal, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, ExportOutlined } from '@ant-design/icons';
import { DashboardLayout } from '@/components/layout';
import { DataTable } from '@/components/ui/DataTable';
import { UserForm } from '@/components/forms/UserForm';
import { DeleteConfirmModal } from '@/components/ui/DeleteConfirmModal';
import { APP_CONSTANTS } from '@/constants';
import type { User, TableColumn, PaginationConfig, SortConfig, FilterConfig } from '@/types';

const { Title, Paragraph } = Typography;

// Mock data - replace with API calls when backend is ready
const generateMockUsers = (count: number): User[] => {
  const roles = Object.values(APP_CONSTANTS.USER_ROLES);
  const statuses = Object.values(APP_CONSTANTS.STATUS);
  
  return Array.from({ length: count }, (_, index) => {
    // Use deterministic values based on index to prevent hydration mismatches
    const daysSinceLastLogin = (index * 7) % 30; // 0-29 days
    const daysSinceCreated = (index * 13) % 365; // 0-364 days
    const daysSinceUpdated = (index * 3) % 30; // 0-29 days
    
    return {
      id: String(index + 1),
      name: `User ${index + 1}`,
      firstName: `User`,
      lastName: `${index + 1}`,
      email: `user${index + 1}@example.com`,
      role: roles[index % roles.length] as any,
      status: statuses[index % statuses.length] as any,
      department: ['IT', 'Finance', 'Operations', 'Support'][index % 4],
      phone: `+1-555-0${String(index + 1).padStart(3, '0')}`,
      lastLogin: new Date(Date.now() - daysSinceLastLogin * 24 * 60 * 60 * 1000).toISOString(),
      lastLoginAt: new Date(Date.now() - daysSinceLastLogin * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - daysSinceCreated * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - daysSinceUpdated * 24 * 60 * 60 * 1000).toISOString(),
      permissions: [],
    };
  });
};

const MOCK_USERS = generateMockUsers(150);

export default function UsersPage() {
  const [mounted, setMounted] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');

  // Initialize data only on client side to prevent hydration issues
  useEffect(() => {
    const mockUsers = generateMockUsers(150);
    setUsers(mockUsers);
    setFilteredUsers(mockUsers);
    setMounted(true);
  }, []);

  // Simulate server-side operations
  const handleTableChange = useCallback(async (
    pagination: PaginationConfig,
    sorter: SortConfig,
    filters: FilterConfig
  ) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let result = [...users];
    
    // Apply filters
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.department.toLowerCase().includes(searchTerm)
      );
    }
    
    if (filters.role && filters.role.length > 0) {
      result = result.filter(user => filters.role!.includes(user.role));
    }
    
    if (filters.status && filters.status.length > 0) {
      result = result.filter(user => filters.status!.includes(user.status));
    }
    
    if (filters.department && filters.department.length > 0) {
      result = result.filter(user => filters.department!.includes(user.department));
    }
    
    // Apply sorting
    if (sorter.field) {
      result.sort((a, b) => {
        const aValue = a[sorter.field as keyof User];
        const bValue = b[sorter.field as keyof User];
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sorter.order === 'ascend' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        
        if (aValue && bValue && aValue < bValue) return sorter.order === 'ascend' ? -1 : 1;
        if (aValue && bValue && aValue > bValue) return sorter.order === 'ascend' ? 1 : -1;
        return 0;
      });
    }
    
    setFilteredUsers(result);
    setLoading(false);
  }, [users]);

  const handleCreateUser = () => {
    setModalMode('create');
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setModalMode('edit');
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleFormSubmit = async (userData: Partial<User>) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (modalMode === 'create') {
        const newUser: User = {
          id: String(Math.max(...users.map(u => parseInt(u.id))) + 1),
          ...userData,
          permissions: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        } as User;
        
        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('User created successfully');
      } else {
        const updatedUsers = users.map(user =>
          user.id === selectedUser?.id
            ? { ...user, ...userData, updatedAt: new Date().toISOString() }
            : user
        );
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        message.success('User updated successfully');
      }
      
      handleModalClose();
    } catch (error) {
      message.error('Operation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedUser) return;
    
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const updatedUsers = users.filter(user => user.id !== selectedUser.id);
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
      message.success('User deleted successfully');
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    } catch (error) {
      message.error('Failed to delete user. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    // Simulate export functionality
    message.info('Export functionality will be implemented with backend API');
  };

  const columns: TableColumn<User>[] = [
    {
      title: 'Name',
      dataIndex: 'name' as keyof User,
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
      dataIndex: 'role' as keyof User,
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
      dataIndex: 'department' as keyof User,
      key: 'department',
      sorter: false,
      width: 120,
    },
    {
      title: 'Status',
      dataIndex: 'status' as keyof User,
      key: 'status',
      sorter: true,
      width: 100,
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
      dataIndex: 'phone' as keyof User,
      key: 'phone',
      width: 130,
    },
    {
      title: 'Last Login',
      dataIndex: 'lastLoginAt' as keyof User,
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

  // Show loading state until component is mounted to prevent hydration issues
  if (!mounted) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-2"></div>
              <div className="h-4 w-96 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
            </div>
            <div className="flex space-x-2">
              <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
              <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg">
            <div className="h-96 bg-gray-100 dark:bg-gray-700 animate-pulse rounded"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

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
            >
              Add User
            </Button>
          </Space>
        </div>

        {/* Data Table */}
        <Card>
          <DataTable<User>
            columns={columns}
            data={filteredUsers}
            loading={loading}
            onChange={handleTableChange}
            searchable
            searchPlaceholder="Search users by name, email, or department..."
            exportable
            onExport={handleExport}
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
            loading={loading}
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
          loading={loading}
        />
      </div>
    </DashboardLayout>
  );
}
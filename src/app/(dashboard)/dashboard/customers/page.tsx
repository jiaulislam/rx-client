'use client';

import { useState } from 'react';
import { 
  Table, 
  Button, 
  Input, 
  Space, 
  Tag, 
  Avatar,
  Typography,
  Row,
  Col,
  Card,
  Modal,
  Form,
  Select,
  Drawer,
  Dropdown,
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UserOutlined,
  MoreOutlined,
  FilterOutlined,
} from '@/components/ui';
import { DashboardLayout } from '@/components/layout';
import { DynamicForm } from '@/components/forms';
import { getStatusColor, formatCurrency } from '@/utils';
import { formatDisplayDate } from '@/utils/date';
import { Customer, FormField, TableColumn } from '@/types';

const { Title } = Typography;
const { Option } = Select;

// Mock data
const mockCustomers: Customer[] = [
  {
    id: '1',
    customerId: 'CUST-001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+1234567890',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
    },
    status: 'active',
    packageId: 'pkg-1',
    balance: 150.00,
    connectionDate: '2024-01-15T00:00:00.000Z',
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: '2',
    customerId: 'CUST-002',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@email.com',
    phone: '+1234567891',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      country: 'USA',
    },
    status: 'suspended',
    packageId: 'pkg-2',
    balance: -25.50,
    connectionDate: '2024-02-01T00:00:00.000Z',
    createdAt: '2024-02-01T00:00:00.000Z',
    updatedAt: '2024-02-01T00:00:00.000Z',
  },
];

const customerFormFields: FormField[] = [
  { name: 'firstName', label: 'First Name', type: 'text', required: true },
  { name: 'lastName', label: 'Last Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'text', required: true },
  { name: 'address.street', label: 'Street Address', type: 'text', required: true },
  { name: 'address.city', label: 'City', type: 'text', required: true },
  { name: 'address.state', label: 'State', type: 'text', required: true },
  { name: 'address.zipCode', label: 'ZIP Code', type: 'text', required: true },
  { 
    name: 'status', 
    label: 'Status', 
    type: 'select', 
    required: true,
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Inactive', value: 'inactive' },
      { label: 'Suspended', value: 'suspended' },
      { label: 'Pending', value: 'pending' },
    ]
  },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const columns: TableColumn<Customer>[] = [
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <div className="flex items-center space-x-3">
          <Avatar size="small" icon={<UserOutlined />} />
          <div>
            <div className="font-medium">
              {record.firstName} {record.lastName}
            </div>
            <div className="text-sm text-gray-500">{record.customerId}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Contact',
      key: 'contact',
      render: (_, record) => (
        <div>
          <div className="text-sm">{record.email}</div>
          <div className="text-sm text-gray-500">{record.phone}</div>
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      render: (_, record) => (
        <Tag color={getStatusColor(record.status)}>
          {record.status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Balance',
      key: 'balance',
      render: (_, record) => (
        <span className={record.balance < 0 ? 'text-red-500' : 'text-green-500'}>
          {formatCurrency(record.balance)}
        </span>
      ),
    },
    {
      title: 'Connection Date',
      key: 'connectionDate',
      render: (_, record) => formatDisplayDate(record.connectionDate),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              {
                key: 'view',
                icon: <EyeOutlined />,
                label: 'View Details',
                onClick: () => handleViewCustomer(record),
              },
              {
                key: 'edit',
                icon: <EditOutlined />,
                label: 'Edit',
                onClick: () => handleEditCustomer(record),
              },
              {
                type: 'divider' as const,
              },
              {
                key: 'delete',
                icon: <DeleteOutlined />,
                label: 'Delete',
                danger: true,
                onClick: () => handleDeleteCustomer(record.id),
              },
            ],
          }}
          trigger={['click']}
        >
          <Button icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = 
      customer.firstName.toLowerCase().includes(searchText.toLowerCase()) ||
      customer.lastName.toLowerCase().includes(searchText.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchText.toLowerCase()) ||
      customer.customerId.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || customer.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setIsModalVisible(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalVisible(true);
  };

  const handleViewCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDrawerVisible(true);
  };

  const handleDeleteCustomer = (customerId: string) => {
    Modal.confirm({
      title: 'Delete Customer',
      content: 'Are you sure you want to delete this customer?',
      onOk: () => {
        setCustomers(customers.filter(c => c.id !== customerId));
      },
    });
  };

  const handleSubmitCustomer = (values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      if (editingCustomer) {
        // Update existing customer
        setCustomers(customers.map(c => 
          c.id === editingCustomer.id 
            ? { ...c, ...values, updatedAt: new Date().toISOString() }
            : c
        ));
      } else {
        // Add new customer
        const newCustomer: Customer = {
          ...values,
          id: Date.now().toString(),
          customerId: `CUST-${Date.now().toString().slice(-3)}`,
          balance: 0,
          connectionDate: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setCustomers([...customers, newCustomer]);
      }
      setIsModalVisible(false);
      setLoading(false);
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex justify-between items-center">
          <div>
            <Title level={2} className="!mb-2">
              <UserOutlined className="mr-2 text-blue-500" />
              Customer Management
            </Title>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your customers and their subscriptions
            </p>
          </div>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddCustomer}
          >
            Add Customer
          </Button>
        </div>

        {/* Statistics Cards */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <Card>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {customers.length}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Total Customers
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {customers.filter(c => c.status === 'active').length}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Active Customers
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {customers.filter(c => c.balance < 0).length}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Overdue Payments
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Filters and Search */}
        <Card>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={12} md={8}>
              <Input
                placeholder="Search customers..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Select
                placeholder="Filter by status"
                value={selectedStatus}
                onChange={setSelectedStatus}
                style={{ width: '100%' }}
              >
                <Option value="all">All Status</Option>
                <Option value="active">Active</Option>
                <Option value="inactive">Inactive</Option>
                <Option value="suspended">Suspended</Option>
                <Option value="pending">Pending</Option>
              </Select>
            </Col>
            <Col xs={24} sm={24} md={8}>
              <Space>
                <Button icon={<FilterOutlined />}>
                  Advanced Filters
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* Customers Table */}
        <Card>
          <Table
            columns={columns}
            dataSource={filteredCustomers}
            rowKey="id"
            loading={loading}
            pagination={{
              total: filteredCustomers.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `${range[0]}-${range[1]} of ${total} customers`,
            }}
          />
        </Card>
      </div>

      {/* Add/Edit Customer Modal */}
      <Modal
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={600}
      >
        <DynamicForm
          fields={customerFormFields}
          onSubmit={handleSubmitCustomer}
          onCancel={() => setIsModalVisible(false)}
          loading={loading}
          initialValues={editingCustomer || undefined}
          submitText={editingCustomer ? 'Update Customer' : 'Add Customer'}
        />
      </Modal>

      {/* Customer Details Drawer */}
      <Drawer
        title="Customer Details"
        placement="right"
        size="large"
        onClose={() => setIsDrawerVisible(false)}
        open={isDrawerVisible}
      >
        {selectedCustomer && (
          <div className="space-y-6">
            <div className="text-center pb-6 border-b">
              <Avatar size={64} icon={<UserOutlined />} className="mb-4" />
              <Title level={3} className="!mb-1">
                {selectedCustomer.firstName} {selectedCustomer.lastName}
              </Title>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedCustomer.customerId}
              </p>
              <Tag color={getStatusColor(selectedCustomer.status)} className="mt-2">
                {selectedCustomer.status.toUpperCase()}
              </Tag>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Contact Information</h4>
                <p><strong>Email:</strong> {selectedCustomer.email}</p>
                <p><strong>Phone:</strong> {selectedCustomer.phone}</p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Address</h4>
                <p>
                  {selectedCustomer.address.street}<br />
                  {selectedCustomer.address.city}, {selectedCustomer.address.state} {selectedCustomer.address.zipCode}<br />
                  {selectedCustomer.address.country}
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Account Information</h4>
                <p><strong>Balance:</strong> 
                  <span className={selectedCustomer.balance < 0 ? 'text-red-500 ml-2' : 'text-green-500 ml-2'}>
                    {formatCurrency(selectedCustomer.balance)}
                  </span>
                </p>
                <p><strong>Connection Date:</strong> {formatDisplayDate(selectedCustomer.connectionDate)}</p>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </DashboardLayout>
  );
}
'use client';

import React from 'react';
import { Form, Input, Select, Button, Space, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { APP_CONSTANTS } from '@/constants';
import type { User } from '@/types';

const { Option } = Select;

interface UserFormProps {
  user?: User | null;
  onSubmit: (userData: Partial<User>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function UserForm({ user, onSubmit, onCancel, loading = false }: UserFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    const userData: Partial<User> = {
      name: `${values.firstName} ${values.lastName}`,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phone: values.phone,
      role: values.role,
      status: values.status,
      department: values.department,
    };
    onSubmit(userData);
  };

  // Initialize form with user data if editing
  React.useEffect(() => {
    if (user) {
      const nameParts = user.name?.split(' ') || [];
      form.setFieldsValue({
        firstName: user.firstName || nameParts[0] || '',
        lastName: user.lastName || nameParts.slice(1).join(' ') || '',
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        department: user.department,
      });
    }
  }, [user, form]);

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      autoComplete="off"
      requiredMark={false}
    >
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[
              { required: true, message: 'Please enter first name' },
              { min: 2, message: 'First name must be at least 2 characters' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Enter first name"
              size="large"
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[
              { required: true, message: 'Please enter last name' },
              { min: 2, message: 'Last name must be at least 2 characters' },
            ]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Enter last name"
              size="large"
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Please enter email address' },
          { type: 'email', message: 'Please enter a valid email address' },
        ]}
      >
        <Input
          prefix={<MailOutlined className="text-gray-400" />}
          placeholder="Enter email address"
          size="large"
        />
      </Form.Item>

      <Form.Item
        name="phone"
        label="Phone Number"
        rules={[
          { pattern: /^\+?[\d\s\-\(\)]+$/, message: 'Please enter a valid phone number' },
        ]}
      >
        <Input
          prefix={<PhoneOutlined className="text-gray-400" />}
          placeholder="Enter phone number"
          size="large"
        />
      </Form.Item>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: 'Please select a role' }]}
          >
            <Select
              placeholder="Select role"
              size="large"
            >
              {Object.values(APP_CONSTANTS.USER_ROLES).map(role => (
                <Option key={role} value={role}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select a status' }]}
          >
            <Select
              placeholder="Select status"
              size="large"
            >
              {Object.values(APP_CONSTANTS.STATUS).map(status => (
                <Option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="department"
            label="Department"
            rules={[{ required: true, message: 'Please select a department' }]}
          >
            <Select
              placeholder="Select department"
              size="large"
            >
              {['IT', 'Finance', 'Operations', 'Support', 'Sales', 'Marketing', 'HR'].map(dept => (
                <Option key={dept} value={dept}>
                  {dept}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Form.Item className="mb-0 mt-6">
        <Space className="w-full justify-end">
          <Button size="large" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
          >
            {user ? 'Update User' : 'Create User'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
}

export default UserForm;
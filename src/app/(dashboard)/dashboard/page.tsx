'use client';

import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Typography, 
  Progress,
  Tag,
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  WifiOutlined,
  CustomerServiceOutlined,
  LineChartOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@/components/ui';
import { DashboardLayout } from '@/components/layout';
import { formatCurrency, formatNumber } from '@/utils';

const { Title, Paragraph } = Typography;

// Mock data - in real app this would come from API
const dashboardStats = {
  totalCustomers: 1234,
  activeCustomers: 1156,
  totalRevenue: 45678.90,
  monthlyRevenue: 12345.67,
  overdueInvoices: 23,
  activeDevices: 89,
  openTickets: 12,
  bandwidthUsage: 78.5,
};

const recentActivities = [
  { id: 1, type: 'customer', message: 'New customer registered: John Smith', time: '5 min ago' },
  { id: 2, type: 'payment', message: 'Payment received from customer #1234', time: '15 min ago' },
  { id: 3, type: 'device', message: 'Router RH-001 went offline', time: '30 min ago' },
  { id: 4, type: 'ticket', message: 'New support ticket created', time: '1 hour ago' },
];

const topPackages = [
  { name: 'Basic 50 Mbps', customers: 456, revenue: 22800, growth: 12.5 },
  { name: 'Premium 100 Mbps', customers: 324, revenue: 32400, growth: 8.3 },
  { name: 'Ultimate 200 Mbps', customers: 167, revenue: 25050, growth: -2.1 },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="mb-6">
          <Title level={2} className="!mb-2">
            <DashboardOutlined className="mr-2 text-blue-500" />
            Dashboard Overview
          </Title>
          <Paragraph className="text-gray-600 dark:text-gray-400 !mb-0">
            Welcome back! Here's what's happening with your business today.
          </Paragraph>
        </div>

        {/* Key Statistics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="text-center">
              <Statistic
                title={
                  <div className="flex items-center justify-center">
                    <UserOutlined className="mr-2 text-blue-500" />
                    Total Customers
                  </div>
                }
                value={dashboardStats.totalCustomers}
                formatter={(value) => formatNumber(value as number)}
                prefix={<ArrowUpOutlined style={{ color: '#52c41a' }} />}
                suffix={
                  <Tag color="green" size="small" className="ml-2">
                    +5.2%
                  </Tag>
                }
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card className="text-center">
              <Statistic
                title={
                  <div className="flex items-center justify-center">
                    <DollarOutlined className="mr-2 text-green-500" />
                    Monthly Revenue
                  </div>
                }
                value={dashboardStats.monthlyRevenue}
                formatter={(value) => formatCurrency(value as number)}
                prefix={<ArrowUpOutlined style={{ color: '#52c41a' }} />}
                suffix={
                  <Tag color="green" size="small" className="ml-2">
                    +12.3%
                  </Tag>
                }
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card className="text-center">
              <Statistic
                title={
                  <div className="flex items-center justify-center">
                    <WifiOutlined className="mr-2 text-purple-500" />
                    Active Devices
                  </div>
                }
                value={dashboardStats.activeDevices}
                suffix={
                  <Tag color="blue" size="small" className="ml-2">
                    Online
                  </Tag>
                }
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <Card className="text-center">
              <Statistic
                title={
                  <div className="flex items-center justify-center">
                    <CustomerServiceOutlined className="mr-2 text-orange-500" />
                    Open Tickets
                  </div>
                }
                value={dashboardStats.openTickets}
                suffix={
                  dashboardStats.openTickets > 15 ? (
                    <Tag color="red" size="small" className="ml-2">
                      High
                    </Tag>
                  ) : (
                    <Tag color="green" size="small" className="ml-2">
                      Normal
                    </Tag>
                  )
                }
              />
            </Card>
          </Col>
        </Row>

        {/* Charts and Analytics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <Card 
              title={
                <div className="flex items-center">
                  <LineChartOutlined className="mr-2 text-blue-500" />
                  Revenue Analytics
                </div>
              }
              className="h-80"
            >
              <div className="h-54 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <LineChartOutlined style={{ fontSize: 32 }} className="mb-3" />
                  <p className="mb-2">Revenue Chart Placeholder</p>
                  <p className="text-sm">Integrate with Chart.js or similar library</p>
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card title="Bandwidth Usage" className="h-80">
              <div className="space-y-4">
                <div className="text-center">
                  <Progress
                    type="circle"
                    percent={dashboardStats.bandwidthUsage}
                    format={percent => `${percent}%`}
                    strokeColor={{
                      '0%': '#108ee9',
                      '100%': '#87d068',
                    }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-gray-600 dark:text-gray-400 mb-1">
                    Current Usage
                  </p>
                  <p className="text-lg font-semibold">
                    {dashboardStats.bandwidthUsage}% of total capacity
                  </p>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Additional Information */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={12}>
            <Card title="Top Packages" className="h-80">
              <div className="space-y-4">
                {topPackages.map((pkg, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium">{pkg.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {pkg.customers} customers
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(pkg.revenue)}</p>
                      <p className={`text-sm ${pkg.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {pkg.growth > 0 ? '+' : ''}{pkg.growth}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={12}>
            <Card title="Recent Activities" className="h-80">
              <div className="space-y-3 h-54 overflow-y-auto pr-2">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex-shrink-0 mr-3">
                      {activity.type === 'customer' && <UserOutlined className="text-blue-500" />}
                      {activity.type === 'payment' && <DollarOutlined className="text-green-500" />}
                      {activity.type === 'device' && <WifiOutlined className="text-red-500" />}
                      {activity.type === 'ticket' && <CustomerServiceOutlined className="text-orange-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
}
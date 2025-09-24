import { ReactNode } from 'react';

// Common types
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  total?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    current: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
}

// Table and DataTable types
export interface TableColumn<T = any> {
  title: string;
  dataIndex?: keyof T;
  key: string;
  sorter?: boolean | ((a: T, b: T) => number);
  width?: number;
  render?: (value: any, record: T, index: number) => ReactNode;
  filters?: Array<{ text: string; value: any }>;
}

export interface PaginationConfig {
  current: number;
  pageSize: number;
  total: number;
  showSizeChanger?: boolean;
  showQuickJumper?: boolean;
  pageSizeOptions?: string[];
}

export interface SortConfig {
  field: string;
  order: 'ascend' | 'descend';
}

export interface FilterConfig {
  [key: string]: any;
  search?: string;
  role?: string[];
  status?: string[];
  department?: string[];
}

// User and Authentication types
export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  name: string; // Full name for display
  phone?: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  department: string;
  lastLoginAt?: string;
  lastLogin?: string; // Alternative field name for compatibility
  permissions: Permission[];
}

export type UserRole = 'admin' | 'manager' | 'operator' | 'support';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

// Customer types
export interface Customer extends BaseEntity {
  customerId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address;
  status: CustomerStatus;
  packageId: string;
  package?: Package;
  balance: number;
  lastPaymentDate?: string;
  connectionDate: string;
  notes?: string;
  documents?: CustomerDocument[];
}

export type CustomerStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface CustomerDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}

// Package types
export interface Package extends BaseEntity {
  name: string;
  description: string;
  speed: Speed;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  dataLimit?: number; // in GB, null for unlimited
  features: string[];
  isActive: boolean;
}

export interface Speed {
  download: number; // in Mbps
  upload: number; // in Mbps
}

export type BillingCycle = 'monthly' | 'quarterly' | 'annually';

// Billing types
export interface Invoice extends BaseEntity {
  invoiceNumber: string;
  customerId: string;
  customer?: Customer;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: string;
  paidDate?: string;
  items: InvoiceItem[];
  notes?: string;
  paymentMethod?: string;
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Payment extends BaseEntity {
  paymentId: string;
  customerId: string;
  customer?: Customer;
  invoiceId?: string;
  invoice?: Invoice;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  transactionId?: string;
  notes?: string;
  processedAt?: string;
}

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type PaymentMethod = 'cash' | 'card' | 'bank_transfer' | 'check' | 'online';

// Network types
export interface NetworkDevice extends BaseEntity {
  deviceId: string;
  name: string;
  type: DeviceType;
  ipAddress: string;
  macAddress: string;
  location: string;
  status: DeviceStatus;
  lastSeen?: string;
  firmwareVersion: string;
  model: string;
  vendor: string;
  uptime?: number;
  cpuUsage?: number;
  memoryUsage?: number;
  temperature?: number;
}

export type DeviceType = 'router' | 'switch' | 'access_point' | 'modem' | 'server' | 'firewall';
export type DeviceStatus = 'online' | 'offline' | 'maintenance' | 'error';

export interface Connection extends BaseEntity {
  customerId: string;
  customer?: Customer;
  deviceId: string;
  device?: NetworkDevice;
  ipAddress: string;
  macAddress: string;
  status: ConnectionStatus;
  connectedAt?: string;
  disconnectedAt?: string;
  dataUsage: DataUsage;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'suspended';

export interface DataUsage {
  download: number; // in bytes
  upload: number; // in bytes
  total: number; // in bytes
  lastUpdated: string;
}

// Support types
export interface Ticket extends BaseEntity {
  ticketNumber: string;
  customerId?: string;
  customer?: Customer;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  assignedTo?: string;
  assignedUser?: User;
  attachments?: TicketAttachment[];
  comments?: TicketComment[];
  resolvedAt?: string;
  closedAt?: string;
}

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type TicketCategory = 'technical' | 'billing' | 'general' | 'complaint';

export interface TicketAttachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface TicketComment extends BaseEntity {
  ticketId: string;
  authorId: string;
  author?: User;
  content: string;
  isInternal: boolean;
  attachments?: TicketAttachment[];
}

// Report types
export interface ReportFilter {
  dateRange: {
    start: string;
    end: string;
  };
  customerIds?: string[];
  packageIds?: string[];
  status?: string[];
  [key: string]: any;
}

export interface FinancialReport {
  period: string;
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  invoicesCount: number;
  paymentsCount: number;
  overdueAmount: number;
  revenueByPackage: Array<{
    packageName: string;
    revenue: number;
    customerCount: number;
  }>;
  monthlyTrend: Array<{
    month: string;
    revenue: number;
    expenses: number;
  }>;
}

export interface UsageReport {
  period: string;
  totalDataUsage: number;
  averageUsagePerCustomer: number;
  topConsumers: Array<{
    customerId: string;
    customerName: string;
    dataUsage: number;
  }>;
  usageByPackage: Array<{
    packageName: string;
    totalUsage: number;
    averageUsage: number;
    customerCount: number;
  }>;
  bandwidthUtilization: Array<{
    hour: string;
    utilization: number;
  }>;
}

// Component types
export interface TableColumn<T = any> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  render?: (value: any, record: T, index: number) => ReactNode;
  width?: number;
  sorter?: boolean | ((a: T, b: T) => number);
  filterable?: boolean;
  fixed?: 'left' | 'right';
  align?: 'left' | 'center' | 'right';
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'date' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ label: string; value: any }>;
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    message?: string;
  };
}

export interface MenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
  path?: string;
  children?: MenuItem[];
  permission?: string;
}

// Theme types
export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  mode: 'light' | 'dark';
  borderRadius: number;
  fontSize: number;
}

// Notification types
export interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Dashboard types
export interface DashboardStats {
  totalCustomers: number;
  activeCustomers: number;
  totalRevenue: number;
  monthlyRevenue: number;
  overdueInvoices: number;
  activeDevices: number;
  openTickets: number;
  bandwidthUsage: number;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
  }>;
}

// Settings types
export interface SystemSettings {
  companyName: string;
  companyLogo?: string;
  currency: string;
  timezone: string;
  dateFormat: string;
  language: string;
  emailSettings: {
    host: string;
    port: number;
    username: string;
    password: string;
    encryption: 'tls' | 'ssl' | 'none';
  };
  smsSettings: {
    provider: string;
    apiKey: string;
    senderId: string;
  };
  backupSettings: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    retentionDays: number;
  };
}

// Search and filter types
export interface SearchParams {
  query?: string;
  filters?: Record<string, any>;
  sortBy?: string;
  sortOrder?: 'ascend' | 'descend';
  page?: number;
  pageSize?: number;
}

export interface FilterOption {
  label: string;
  value: any;
  count?: number;
}

// File upload types
export interface UploadFile {
  uid: string;
  name: string;
  status: 'uploading' | 'done' | 'error' | 'removed';
  url?: string;
  response?: any;
  error?: any;
  size?: number;
  type?: string;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}
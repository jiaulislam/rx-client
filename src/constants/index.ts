// Application Routes
export const ROUTES = {
  // Public routes
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  
  // Dashboard routes
  DASHBOARD: '/dashboard',
  
  // Customer Management
  CUSTOMERS: '/dashboard/customers',
  CUSTOMER_DETAILS: '/dashboard/customers/:id',
  ADD_CUSTOMER: '/dashboard/customers/add',
  
  // Billing Management
  BILLING: '/dashboard/billing',
  INVOICES: '/dashboard/billing/invoices',
  PAYMENTS: '/dashboard/billing/payments',
  PACKAGES: '/dashboard/billing/packages',
  
  // Network Management
  NETWORK: '/dashboard/network',
  DEVICES: '/dashboard/network/devices',
  CONNECTIONS: '/dashboard/network/connections',
  BANDWIDTH: '/dashboard/network/bandwidth',
  
  // Reports
  REPORTS: '/dashboard/reports',
  FINANCIAL_REPORTS: '/dashboard/reports/financial',
  USAGE_REPORTS: '/dashboard/reports/usage',
  CUSTOMER_REPORTS: '/dashboard/reports/customers',
  
  // Settings
  SETTINGS: '/dashboard/settings',
  PROFILE: '/dashboard/settings/profile',
  SYSTEM_SETTINGS: '/dashboard/settings/system',
  USER_MANAGEMENT: '/dashboard/settings/users',
  
  // Support
  SUPPORT: '/dashboard/support',
  TICKETS: '/dashboard/support/tickets',
  MAINTENANCE: '/dashboard/support/maintenance',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  
  // Customers
  CUSTOMERS: {
    LIST: '/customers',
    CREATE: '/customers',
    UPDATE: '/customers/:id',
    DELETE: '/customers/:id',
    GET_BY_ID: '/customers/:id',
    SEARCH: '/customers/search',
  },
  
  // Billing
  BILLING: {
    INVOICES: '/billing/invoices',
    PAYMENTS: '/billing/payments',
    PACKAGES: '/billing/packages',
    GENERATE_INVOICE: '/billing/invoices/generate',
    PAYMENT_HISTORY: '/billing/payments/history',
  },
  
  // Network
  NETWORK: {
    DEVICES: '/network/devices',
    CONNECTIONS: '/network/connections',
    BANDWIDTH: '/network/bandwidth',
    STATUS: '/network/status',
  },
  
  // Reports
  REPORTS: {
    FINANCIAL: '/reports/financial',
    USAGE: '/reports/usage',
    CUSTOMERS: '/reports/customers',
    EXPORT: '/reports/export',
  },
  
  // Settings
  SETTINGS: {
    PROFILE: '/settings/profile',
    SYSTEM: '/settings/system',
    USERS: '/settings/users',
  },
  
  // Support
  SUPPORT: {
    TICKETS: '/support/tickets',
    MAINTENANCE: '/support/maintenance',
  },
} as const;

// Application Constants
export const APP_CONSTANTS = {
  APP_NAME: 'ISP Billing Solution',
  APP_DESCRIPTION: 'Comprehensive ISP Billing and Management System',
  VERSION: '1.0.0',
  
  // Pagination
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: ['10', '20', '50', '100'],
  
  // Date formats
  DATE_FORMAT: 'YYYY-MM-DD',
  DATETIME_FORMAT: 'YYYY-MM-DD HH:mm:ss',
  DISPLAY_DATE_FORMAT: 'MMM DD, YYYY',
  DISPLAY_DATETIME_FORMAT: 'MMM DD, YYYY HH:mm',
  
  // File upload
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_FILE_TYPES: ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'],
  
  // Currency
  CURRENCY: 'USD',
  CURRENCY_SYMBOL: '$',
  
  // Status values
  STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    PENDING: 'pending',
    SUSPENDED: 'suspended',
    CANCELLED: 'cancelled',
  },
  
  // Customer status
  CUSTOMER_STATUS: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    SUSPENDED: 'suspended',
    PENDING: 'pending',
  },
  
  // Invoice status
  INVOICE_STATUS: {
    DRAFT: 'draft',
    SENT: 'sent',
    PAID: 'paid',
    OVERDUE: 'overdue',
    CANCELLED: 'cancelled',
  },
  
  // Payment status
  PAYMENT_STATUS: {
    PENDING: 'pending',
    COMPLETED: 'completed',
    FAILED: 'failed',
    REFUNDED: 'refunded',
  },
  
  // Network device status
  DEVICE_STATUS: {
    ONLINE: 'online',
    OFFLINE: 'offline',
    MAINTENANCE: 'maintenance',
    ERROR: 'error',
  },
  
  // User roles
  USER_ROLES: {
    ADMIN: 'admin',
    MANAGER: 'manager',
    OPERATOR: 'operator',
    SUPPORT: 'support',
  },
  
  // Ticket priorities
  TICKET_PRIORITIES: {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical',
  },
  
  // Ticket status
  TICKET_STATUS: {
    OPEN: 'open',
    IN_PROGRESS: 'in_progress',
    RESOLVED: 'resolved',
    CLOSED: 'closed',
  },
} as const;
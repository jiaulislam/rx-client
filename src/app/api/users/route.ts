import { NextRequest, NextResponse } from 'next/server';
import { User, PaginatedResponse, ApiResponse } from '@/types';

// Mock data generator
const generateMockUsers = (count: number): User[] => {
  const roles = ['admin', 'manager', 'operator', 'support'];
  const statuses = ['active', 'inactive', 'suspended'];
  const departments = ['IT', 'Finance', 'Operations', 'Support'];
  
  return Array.from({ length: count }, (_, index) => {
    const daysSinceLastLogin = (index * 7) % 30;
    const daysSinceCreated = (index * 13) % 365;
    const daysSinceUpdated = (index * 3) % 30;
    
    return {
      id: String(index + 1),
      firstName: `User`,
      lastName: `${index + 1}`,
      name: `User ${index + 1}`,
      email: `user${index + 1}@example.com`,
      role: roles[index % roles.length] as any,
      status: statuses[index % statuses.length] as any,
      department: departments[index % departments.length],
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

export async function GET(request: NextRequest) {
  // Add delay to simulate real API
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const { searchParams } = new URL(request.url);
  
  // Parse query parameters
  const page = parseInt(searchParams.get('page') || '1');
  const pageSize = parseInt(searchParams.get('pageSize') || '10');
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sortBy') || '';
  const sortOrder = searchParams.get('sortOrder') || 'asc';
  const role = searchParams.getAll('role');
  const status = searchParams.getAll('status');
  const department = searchParams.getAll('department');

  let filteredUsers = [...MOCK_USERS];

  // Apply search filter
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredUsers = filteredUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.department.toLowerCase().includes(searchTerm)
    );
  }

  // Apply role filter
  if (role.length > 0) {
    filteredUsers = filteredUsers.filter(user => role.includes(user.role));
  }

  // Apply status filter
  if (status.length > 0) {
    filteredUsers = filteredUsers.filter(user => status.includes(user.status));
  }

  // Apply department filter
  if (department.length > 0) {
    filteredUsers = filteredUsers.filter(user => department.includes(user.department));
  }

  // Apply sorting
  if (sortBy) {
    filteredUsers.sort((a, b) => {
      const aValue = a[sortBy as keyof User];
      const bValue = b[sortBy as keyof User];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (aValue && bValue) {
        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  // Apply pagination
  const total = filteredUsers.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  const response: ApiResponse<PaginatedResponse<User>> = {
    success: true,
    message: 'Users retrieved successfully',
    data: {
      data: paginatedUsers,
      pagination: {
        current: page,
        pageSize,
        total,
        totalPages,
      },
    },
  };

  return NextResponse.json(response);
}

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json();
    
    // Add delay to simulate real API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate new user
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      name: `${userData.firstName} ${userData.lastName}`,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      role: userData.role,
      status: userData.status,
      department: userData.department,
      permissions: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: undefined,
      lastLogin: undefined,
    };
    
    MOCK_USERS.push(newUser);
    
    const response: ApiResponse<User> = {
      success: true,
      message: 'User created successfully',
      data: newUser,
    };
    
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create user',
        errors: [error instanceof Error ? error.message : 'Unknown error'],
      },
      { status: 400 }
    );
  }
}
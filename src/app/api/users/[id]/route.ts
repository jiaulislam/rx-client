import { NextRequest, NextResponse } from 'next/server';
import { User, ApiResponse } from '@/types';

// This would normally come from a database
// For demo purposes, we'll use a simple in-memory store
let users: User[] = [];

// Initialize with some mock data if empty
if (users.length === 0) {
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
  
  users = generateMockUsers(150);
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  
  // Add delay to simulate real API
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return NextResponse.json(
      {
        success: false,
        message: 'User not found',
        data: null,
      },
      { status: 404 }
    );
  }
  
  const response: ApiResponse<User> = {
    success: true,
    message: 'User retrieved successfully',
    data: user,
  };
  
  return NextResponse.json(response);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const updateData = await request.json();
    
    // Add delay to simulate real API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          message: 'User not found',
          data: null,
        },
        { status: 404 }
      );
    }
    
    // Update user
    const updatedUser: User = {
      ...users[userIndex],
      ...updateData,
      name: updateData.firstName && updateData.lastName 
        ? `${updateData.firstName} ${updateData.lastName}`
        : users[userIndex].name,
      updatedAt: new Date().toISOString(),
    };
    
    users[userIndex] = updatedUser;
    
    const response: ApiResponse<User> = {
      success: true,
      message: 'User updated successfully',
      data: updatedUser,
    };
    
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to update user',
        errors: [error instanceof Error ? error.message : 'Unknown error'],
      },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    
    // Add delay to simulate real API
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          message: 'User not found',
          data: null,
        },
        { status: 404 }
      );
    }
    
    // Prevent deleting admin users
    if (users[userIndex].role === 'admin') {
      return NextResponse.json(
        {
          success: false,
          message: 'Cannot delete admin users',
          errors: ['Admin users cannot be deleted'],
        },
        { status: 403 }
      );
    }
    
    // Remove user
    users.splice(userIndex, 1);
    
    const response: ApiResponse<void> = {
      success: true,
      message: 'User deleted successfully',
      data: undefined,
    };
    
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to delete user',
        errors: [error instanceof Error ? error.message : 'Unknown error'],
      },
      { status: 400 }
    );
  }
}
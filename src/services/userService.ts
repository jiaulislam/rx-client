import { apiClient } from './apiClient';
import { User, PaginatedResponse, ApiResponse } from '@/types';
import { buildApiQueryString, type ListQueryParams } from '@/utils/urlParams';

export interface UserListParams extends ListQueryParams {
  role?: string[];
  status?: string[];
  department?: string[];
}

export interface CreateUserData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  status: string;
  department: string;
}

export interface UpdateUserData extends Partial<CreateUserData> {
  id: string;
}

class UserService {
  private baseEndpoint = '/users';

  /**
   * Get paginated list of users
   */
  async getUsers(params: UserListParams = {}): Promise<ApiResponse<PaginatedResponse<User>>> {
    const queryString = buildApiQueryString(params);
    const endpoint = queryString ? `${this.baseEndpoint}?${queryString}` : this.baseEndpoint;
    return apiClient.get<PaginatedResponse<User>>(endpoint);
  }

  /**
   * Get user by ID
   */
  async getUserById(id: string): Promise<ApiResponse<User>> {
    return apiClient.get<User>(`${this.baseEndpoint}/${id}`);
  }

  /**
   * Create new user
   */
  async createUser(userData: CreateUserData): Promise<ApiResponse<User>> {
    return apiClient.post<User>(this.baseEndpoint, userData);
  }

  /**
   * Update user
   */
  async updateUser(id: string, userData: Partial<UpdateUserData>): Promise<ApiResponse<User>> {
    return apiClient.put<User>(`${this.baseEndpoint}/${id}`, userData);
  }

  /**
   * Delete user
   */
  async deleteUser(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${this.baseEndpoint}/${id}`);
  }

  /**
   * Get user roles for filters
   */
  async getUserRoles(): Promise<ApiResponse<string[]>> {
    return apiClient.get<string[]>(`${this.baseEndpoint}/roles`);
  }

  /**
   * Get user departments for filters
   */
  async getUserDepartments(): Promise<ApiResponse<string[]>> {
    return apiClient.get<string[]>(`${this.baseEndpoint}/departments`);
  }

  /**
   * Bulk update users
   */
  async bulkUpdateUsers(userIds: string[], updates: Partial<CreateUserData>): Promise<ApiResponse<User[]>> {
    return apiClient.put<User[]>(`${this.baseEndpoint}/bulk`, {
      userIds,
      updates,
    });
  }

  /**
   * Bulk delete users
   */
  async bulkDeleteUsers(userIds: string[]): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${this.baseEndpoint}/bulk`, {
      'Content-Type': 'application/json',
    }, { userIds });
  }

  /**
   * Export users
   */
  async exportUsers(params: UserListParams = {}, format: 'csv' | 'xlsx' = 'csv'): Promise<Blob> {
    const queryString = buildApiQueryString({ ...params, format });
    const endpoint = `${this.baseEndpoint}/export?${queryString}`;
    return apiClient.downloadFile(endpoint);
  }
}

export const userService = new UserService();
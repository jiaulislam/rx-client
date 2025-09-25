import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { userService, type UserListParams, type CreateUserData, type UpdateUserData } from '@/services/userService';
import { User, PaginatedResponse } from '@/types';

// Query Keys
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params: UserListParams) => [...userKeys.lists(), params] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
  roles: () => [...userKeys.all, 'roles'] as const,
  departments: () => [...userKeys.all, 'departments'] as const,
};

/**
 * Hook to fetch paginated users list
 */
export function useUsers(params: UserListParams = {}) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => userService.getUsers(params),
    select: (response) => response.data,
    staleTime: 2 * 60 * 1000, // 2 minutes
    placeholderData: (previousData) => previousData, // Keep previous data while loading new data
  });
}

/**
 * Hook to fetch user by ID
 */
export function useUser(id: string, enabled = true) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => userService.getUserById(id),
    select: (response) => response.data,
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to fetch user roles for filters
 */
export function useUserRoles() {
  return useQuery({
    queryKey: userKeys.roles(),
    queryFn: () => userService.getUserRoles(),
    select: (response) => response.data,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

/**
 * Hook to fetch user departments for filters
 */
export function useUserDepartments() {
  return useQuery({
    queryKey: userKeys.departments(),
    queryFn: () => userService.getUserDepartments(),
    select: (response) => response.data,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

/**
 * Hook to create a new user
 */
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userData: CreateUserData) => userService.createUser(userData),
    onSuccess: (response) => {
      message.success('User created successfully');
      
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
      
      // Optionally add the new user to the cache
      if (response.data) {
        queryClient.setQueryData(userKeys.detail(response.data.id), response);
      }
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create user');
    },
  });
}

/**
 * Hook to update a user
 */
export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...userData }: UpdateUserData) => 
      userService.updateUser(id, userData),
    onSuccess: (response, variables) => {
      message.success('User updated successfully');
      
      // Update the specific user in cache
      if (response.data) {
        queryClient.setQueryData(userKeys.detail(variables.id), response);
      }
      
      // Invalidate users list to refresh
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update user');
    },
  });
}

/**
 * Hook to delete a user
 */
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userService.deleteUser(id),
    onSuccess: (_, deletedId) => {
      message.success('User deleted successfully');
      
      // Remove user from cache
      queryClient.removeQueries({ queryKey: userKeys.detail(deletedId) });
      
      // Invalidate users list to refresh
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete user');
    },
  });
}

/**
 * Hook to bulk update users
 */
export function useBulkUpdateUsers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userIds, updates }: { userIds: string[]; updates: Partial<CreateUserData> }) =>
      userService.bulkUpdateUsers(userIds, updates),
    onSuccess: () => {
      message.success('Users updated successfully');
      
      // Invalidate all user-related queries
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update users');
    },
  });
}

/**
 * Hook to bulk delete users
 */
export function useBulkDeleteUsers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userIds: string[]) => userService.bulkDeleteUsers(userIds),
    onSuccess: (_, deletedIds) => {
      message.success(`${deletedIds.length} users deleted successfully`);
      
      // Remove deleted users from cache
      deletedIds.forEach(id => {
        queryClient.removeQueries({ queryKey: userKeys.detail(id) });
      });
      
      // Invalidate users list to refresh
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete users');
    },
  });
}

/**
 * Hook to export users
 */
export function useExportUsers() {
  return useMutation({
    mutationFn: ({ params, format }: { params?: UserListParams; format?: 'csv' | 'xlsx' }) =>
      userService.exportUsers(params, format),
    onSuccess: (blob, variables) => {
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `users.${variables.format || 'csv'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      message.success('Users exported successfully');
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to export users');
    },
  });
}

/**
 * Utility hook to prefetch user details
 */
export function usePrefetchUser() {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: userKeys.detail(id),
      queryFn: () => userService.getUserById(id),
      staleTime: 5 * 60 * 1000,
    });
  };
}
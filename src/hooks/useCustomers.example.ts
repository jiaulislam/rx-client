import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { 
  customerService, 
  type CustomerListParams, 
  type CreateCustomerData, 
  type UpdateCustomerData 
} from '@/services/customerService.example';
import { Customer, PaginatedResponse } from '@/types';

// Query Keys
export const customerKeys = {
  all: ['customers'] as const,
  lists: () => [...customerKeys.all, 'list'] as const,
  list: (params: CustomerListParams) => [...customerKeys.lists(), params] as const,
  details: () => [...customerKeys.all, 'detail'] as const,
  detail: (id: string) => [...customerKeys.details(), id] as const,
};

/**
 * Hook to fetch paginated customers list
 */
export function useCustomers(params: CustomerListParams = {}) {
  return useQuery({
    queryKey: customerKeys.list(params),
    queryFn: () => customerService.getCustomers(params),
    select: (response) => response.data,
    staleTime: 2 * 60 * 1000, // 2 minutes
    placeholderData: (previousData) => previousData,
  });
}

/**
 * Hook to fetch customer by ID
 */
export function useCustomer(id: string, enabled = true) {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => customerService.getCustomerById(id),
    select: (response) => response.data,
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

/**
 * Hook to create a new customer
 */
export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (customerData: CreateCustomerData) => customerService.createCustomer(customerData),
    onSuccess: (response) => {
      message.success('Customer created successfully');
      
      // Invalidate and refetch customers list
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
      
      // Add the new customer to the cache
      if (response.data) {
        queryClient.setQueryData(customerKeys.detail(response.data.id), response);
      }
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create customer');
    },
  });
}

/**
 * Hook to update a customer
 */
export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...customerData }: UpdateCustomerData) => 
      customerService.updateCustomer(id, customerData),
    onSuccess: (response, variables) => {
      message.success('Customer updated successfully');
      
      // Update the specific customer in cache
      if (response.data) {
        queryClient.setQueryData(customerKeys.detail(variables.id), response);
      }
      
      // Invalidate customers list to refresh
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update customer');
    },
  });
}

/**
 * Hook to delete a customer
 */
export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => customerService.deleteCustomer(id),
    onSuccess: (_, deletedId) => {
      message.success('Customer deleted successfully');
      
      // Remove customer from cache
      queryClient.removeQueries({ queryKey: customerKeys.detail(deletedId) });
      
      // Invalidate customers list to refresh
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete customer');
    },
  });
}
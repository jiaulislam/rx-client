import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '@/constants';
import { 
  Customer, 
  PaginatedResponse, 
  ApiResponse,
  SearchParams 
} from '@/types';

export class CustomerService {
  static async getCustomers(params?: SearchParams): Promise<ApiResponse<PaginatedResponse<Customer>>> {
    const searchParams = new URLSearchParams();
    
    if (params?.query) searchParams.append('query', params.query);
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.pageSize) searchParams.append('pageSize', params.pageSize.toString());
    if (params?.sortBy) searchParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) searchParams.append('sortOrder', params.sortOrder);
    
    if (params?.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(`filter[${key}]`, value.toString());
        }
      });
    }

    const queryString = searchParams.toString();
    const endpoint = queryString ? `${API_ENDPOINTS.CUSTOMERS.LIST}?${queryString}` : API_ENDPOINTS.CUSTOMERS.LIST;
    
    return apiClient.get<PaginatedResponse<Customer>>(endpoint);
  }

  static async getCustomerById(id: string): Promise<ApiResponse<Customer>> {
    const endpoint = API_ENDPOINTS.CUSTOMERS.GET_BY_ID.replace(':id', id);
    return apiClient.get<Customer>(endpoint);
  }

  static async createCustomer(customerData: Partial<Customer>): Promise<ApiResponse<Customer>> {
    return apiClient.post<Customer>(API_ENDPOINTS.CUSTOMERS.CREATE, customerData);
  }

  static async updateCustomer(id: string, customerData: Partial<Customer>): Promise<ApiResponse<Customer>> {
    const endpoint = API_ENDPOINTS.CUSTOMERS.UPDATE.replace(':id', id);
    return apiClient.put<Customer>(endpoint, customerData);
  }

  static async deleteCustomer(id: string): Promise<ApiResponse<void>> {
    const endpoint = API_ENDPOINTS.CUSTOMERS.DELETE.replace(':id', id);
    return apiClient.delete<void>(endpoint);
  }

  static async searchCustomers(query: string): Promise<ApiResponse<Customer[]>> {
    const endpoint = `${API_ENDPOINTS.CUSTOMERS.SEARCH}?query=${encodeURIComponent(query)}`;
    return apiClient.get<Customer[]>(endpoint);
  }
}
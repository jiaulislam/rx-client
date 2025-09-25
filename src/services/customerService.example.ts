import { apiClient } from './apiClient';
import { Customer, PaginatedResponse, ApiResponse } from '@/types';
import { buildApiQueryString, type ListQueryParams } from '@/utils/urlParams';

export interface CustomerListParams extends ListQueryParams {
  status?: string[];
  packageId?: string[];
  connectionDate?: string; // Date range filter
}

export interface CreateCustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  packageId: string;
  connectionDate: string;
  notes?: string;
}

export interface UpdateCustomerData extends Partial<CreateCustomerData> {
  id: string;
}

class CustomerService {
  private baseEndpoint = '/customers';

  /**
   * Get paginated list of customers
   */
  async getCustomers(params: CustomerListParams = {}): Promise<ApiResponse<PaginatedResponse<Customer>>> {
    const queryString = buildApiQueryString(params);
    const endpoint = queryString ? `${this.baseEndpoint}?${queryString}` : this.baseEndpoint;
    return apiClient.get<PaginatedResponse<Customer>>(endpoint);
  }

  /**
   * Get customer by ID
   */
  async getCustomerById(id: string): Promise<ApiResponse<Customer>> {
    return apiClient.get<Customer>(`${this.baseEndpoint}/${id}`);
  }

  /**
   * Create new customer
   */
  async createCustomer(customerData: CreateCustomerData): Promise<ApiResponse<Customer>> {
    return apiClient.post<Customer>(this.baseEndpoint, customerData);
  }

  /**
   * Update customer
   */
  async updateCustomer(id: string, customerData: Partial<UpdateCustomerData>): Promise<ApiResponse<Customer>> {
    return apiClient.put<Customer>(`${this.baseEndpoint}/${id}`, customerData);
  }

  /**
   * Delete customer
   */
  async deleteCustomer(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`${this.baseEndpoint}/${id}`);
  }

  /**
   * Export customers
   */
  async exportCustomers(params: CustomerListParams = {}, format: 'csv' | 'xlsx' = 'csv'): Promise<Blob> {
    const queryString = buildApiQueryString({ ...params, format });
    const endpoint = `${this.baseEndpoint}/export?${queryString}`;
    return apiClient.downloadFile(endpoint);
  }
}

export const customerService = new CustomerService();
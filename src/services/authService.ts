import { apiClient } from './apiClient';
import { API_ENDPOINTS } from '@/constants';
import { 
  LoginCredentials, 
  RegisterData, 
  User, 
  ApiResponse 
} from '@/types';

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await apiClient.post<{ user: User; token: string }>(
      API_ENDPOINTS.AUTH.LOGIN, 
      credentials
    );
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  static async register(userData: RegisterData): Promise<ApiResponse<{ user: User; token: string }>> {
    const response = await apiClient.post<{ user: User; token: string }>(
      API_ENDPOINTS.AUTH.REGISTER, 
      userData
    );
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  static async logout(): Promise<ApiResponse<void>> {
    const response = await apiClient.post<void>(API_ENDPOINTS.AUTH.LOGOUT);
    apiClient.clearAuthToken();
    return response;
  }

  static async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    const response = await apiClient.post<{ token: string }>(API_ENDPOINTS.AUTH.REFRESH);
    
    if (response.success && response.data.token) {
      apiClient.setAuthToken(response.data.token);
    }
    
    return response;
  }

  static async forgotPassword(email: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
  }

  static async resetPassword(token: string, newPassword: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>(API_ENDPOINTS.AUTH.RESET_PASSWORD, { 
      token, 
      password: newPassword 
    });
  }

  static async getCurrentUser(): Promise<ApiResponse<User>> {
    return apiClient.get<User>('/auth/me');
  }
}
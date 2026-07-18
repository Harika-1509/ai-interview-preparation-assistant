import { apiClient } from '@/lib/apiClient';
import { ApiResponse, User } from '@/types';

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}
export interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  signup: (payload: SignupPayload) =>
    apiClient.post<ApiResponse<{ user: User }> & { token: string }>('/auth/signup', payload).then((r) => r.data),

  login: (payload: LoginPayload) =>
    apiClient.post<ApiResponse<{ user: User }> & { token: string }>('/auth/login', payload).then((r) => r.data),

  logout: () => apiClient.post('/auth/logout').then((r) => r.data),

  getMe: () => apiClient.get<ApiResponse<{ user: User }>>('/auth/me').then((r) => r.data),
};

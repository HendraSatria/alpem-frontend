import api from './api';

export interface LoginPayload {
  username: string;
  password: string;
  role: 'admin' | 'petugas';
}

export interface User {
  id_petugas: string;
  nama_petugas: string;
  username: string;
  email: string;
  role: 'admin' | 'petugas';
  token: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: User;
}

// Login
export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>('/auth/login.php', payload);
    
    if (response.data.success && response.data.data) {
      // Simpan token ke localStorage
      localStorage.setItem('auth_token', response.data.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.data));
    }
    
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || 'Login gagal'
    };
  }
};

// Logout
export const logout = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
};

// Get current user
export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Get token
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('auth_token');
};

// Check if user has specific role
export const hasRole = (role: 'admin' | 'petugas'): boolean => {
  const user = getCurrentUser();
  return user?.role === role;
};

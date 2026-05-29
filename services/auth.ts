import axios from 'axios';
import SecureStorage from './storage';

const API_URL = 'https://your-api.com/api'; // Replace with your API URL

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  sessionToken: string;
  user: User;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

class AuthService {
  static async signup(data: SignupData): Promise<AuthResponse> {
    try {
      const response = await axios.post(`${API_URL}/signup`, data);
      const { sessionToken, user } = response.data;
      
      if (sessionToken) {
        await SecureStorage.setToken(sessionToken);
      }
      
      return { sessionToken, user };
    } catch (error: any) {
      console.error('Signup error:', error.response?.data || error.message);
      throw this.handleError(error);
    }
  }

  static async login(data: LoginData): Promise<AuthResponse> {
    try {
      const response = await axios.post(`${API_URL}/login`, data);
      const { sessionToken, user } = response.data;
      
      if (sessionToken) {
        await SecureStorage.setToken(sessionToken);
      }
      
      return { sessionToken, user };
    } catch (error: any) {
      console.error('Login error:', error.response?.data || error.message);
      throw this.handleError(error);
    }
  }

  static async logout(): Promise<void> {
    try {
      const token = await SecureStorage.getToken();
      if (token) {
        await axios.post(`${API_URL}/logout`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      await SecureStorage.removeToken();
    } catch (error: any) {
      console.error('Logout error:', error.response?.data || error.message);
      await SecureStorage.removeToken(); // Remove token even if API call fails
      throw this.handleError(error);
    }
  }

  static async checkAuthStatus(): Promise<boolean> {
    try {
      const token = await SecureStorage.getToken();
      if (!token) return false;

      const response = await axios.get(`${API_URL}/validate-token`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      return response.data.valid === true;
    } catch (error) {
      console.error('Token validation error:', error);
      return false;
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const token = await SecureStorage.getToken();
      if (!token) return null;

      const response = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      return response.data.user;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  private static handleError(error: any): Error {
    if (error.response) {
      const message = error.response.data.message || 'Authentication failed';
      return new Error(message);
    }
    return new Error('Network error. Please check your connection.');
  }
}

export default AuthService;
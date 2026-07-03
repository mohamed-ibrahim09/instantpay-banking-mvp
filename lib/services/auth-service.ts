import type { User } from '../types';
import { mockUser } from './mock-data';

// Mock authentication service
// In production, this would connect to AWS Cognito or similar
export const authService = {
  async login(email: string, password: string): Promise<User> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    if (password.length < 6) {
      throw new Error('Invalid credentials');
    }
    
    // Mock successful login - return user data
    localStorage.setItem('auth_token', 'mock_token_' + Date.now());
    localStorage.setItem('user', JSON.stringify(mockUser));
    
    return mockUser;
  },

  async register(name: string, email: string, password: string): Promise<User> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock validation
    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }
    
    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }
    
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    // Mock successful registration
    const newUser: User = {
      ...mockUser,
      id: 'user-' + Date.now(),
      name,
      email,
    };
    
    localStorage.setItem('auth_token', 'mock_token_' + Date.now());
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return newUser;
  },

  async logout(): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  async getCurrentUser(): Promise<User | null> {
    // Check localStorage for existing session
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('auth_token');
    
    if (savedUser && token) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }
    
    return null;
  },
};

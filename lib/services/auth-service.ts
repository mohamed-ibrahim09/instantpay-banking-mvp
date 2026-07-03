import type { AuthUser } from '../types';

// Mock authentication service with user profile
const mockAuthUser: AuthUser = {
  sub: 'us-east-1_t0iojwwU5:12345678-1234-1234-1234-123456789012',
  username: 'john.doe',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phoneNumber: '+1 (555) 123-4567',
};

export const authService = {
  async login(username: string, password: string): Promise<AuthUser> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    if (password.length < 6) {
      throw new Error('Invalid credentials');
    }

    // Mock successful login - store token and user
    localStorage.setItem('auth_token', 'mock_token_' + Date.now());
    localStorage.setItem('user', JSON.stringify(mockAuthUser));

    return mockAuthUser;
  },

  async register(
    username: string,
    password: string,
    name: string,
    email: string,
    phoneNumber: string
  ): Promise<AuthUser> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!username || !password || !name || !email) {
      throw new Error('All required fields are needed');
    }

    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Mock successful registration
    const newUser: AuthUser = {
      sub: 'us-east-1_t0iojwwU5:' + Math.random().toString(36).substr(2, 9),
      username,
      name,
      email,
      phoneNumber,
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

  async getCurrentUser(): Promise<AuthUser | null> {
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

    // Return mock user if no session (for demo purposes)
    return mockAuthUser;
  },

  async refreshUser(): Promise<AuthUser | null> {
    return await authService.getCurrentUser();
  },
};

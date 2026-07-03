'use client';

import type { User } from '../types';
import { signUp, signIn, signOut, getCurrentUser, confirmSignUp, resendSignUpCode } from 'aws-amplify/auth';
import '../config/amplify';

// AWS Cognito authentication service
export const authService = {
  async login(email: string, password: string): Promise<User> {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    try {
      await signIn({
        username: email,
        password,
      });

      // Get current user details after successful sign in
      const user = await authService.getCurrentUser();

      if (!user) {
        throw new Error('Failed to retrieve user information');
      }

      return user;
    } catch (error: any) {
      const errorMessage = error?.message || 'Sign in failed';
      
      // Handle specific Cognito errors
      if (errorMessage.includes('UserNotConfirmedException')) {
        throw new Error('Please verify your email before logging in');
      } else if (errorMessage.includes('NotAuthorizedException') || errorMessage.includes('InvalidParameterException')) {
        throw new Error('Invalid email or password');
      } else if (errorMessage.includes('UserNotFoundException')) {
        throw new Error('User does not exist');
      }
      
      throw new Error(errorMessage);
    }
  },

  async register(name: string, email: string, password: string): Promise<User> {
    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }

    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }

    try {
      const { userId } = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email: email,
            name: name,
          },
          autoSignIn: false, // Require email verification before sign in
        },
      });

      // Return a temporary user object for redirect to verification page
      return {
        id: userId || '',
        name,
        email,
        phone: '',
        country: '',
        accountType: 'savings',
        balance: 0,
        accountNumber: '',
      };
    } catch (error: any) {
      const errorMessage = error?.message || 'Sign up failed';

      if (errorMessage.includes('UsernameExistsException')) {
        throw new Error('Email is already registered');
      } else if (errorMessage.includes('InvalidPasswordException')) {
        throw new Error('Password does not meet requirements');
      }

      throw new Error(errorMessage);
    }
  },

  async confirmSignUp(email: string, code: string): Promise<void> {
    if (!email || !code) {
      throw new Error('Email and verification code are required');
    }

    try {
      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });
    } catch (error: any) {
      const errorMessage = error?.message || 'Verification failed';

      if (errorMessage.includes('InvalidParameterException') || errorMessage.includes('CodeMismatchException')) {
        throw new Error('Invalid verification code');
      } else if (errorMessage.includes('ExpiredCodeException')) {
        throw new Error('Verification code has expired');
      }

      throw new Error(errorMessage);
    }
  },

  async resendConfirmationCode(email: string): Promise<void> {
    if (!email) {
      throw new Error('Email is required');
    }

    try {
      await resendSignUpCode({
        username: email,
      });
    } catch (error: any) {
      const errorMessage = error?.message || 'Failed to resend code';
      throw new Error(errorMessage);
    }
  },

  async logout(): Promise<void> {
    try {
      await signOut();
    } catch (error: any) {
      console.error('Logout error:', error);
      // Continue with logout even if there's an error
    }
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const cognitoUser = await getCurrentUser();

      if (!cognitoUser) {
        return null;
      }

      // Map Cognito user attributes to User type
      const userEmail = cognitoUser.username || '';

      return {
        id: cognitoUser.userId || '',
        name: cognitoUser.username || 'User',
        email: userEmail,
        phone: '',
        country: '',
        accountType: 'savings',
        balance: 0,
        accountNumber: '',
      };
    } catch (error) {
      // User is not authenticated
      return null;
    }
  },
};

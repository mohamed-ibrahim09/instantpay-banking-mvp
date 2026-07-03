import { signIn, signUp, signOut, getCurrentUser } from 'aws-amplify/auth';
import type { AuthUser } from '../types';
import '../config/amplify';

// Extract user attributes from Cognito user object
function mapCognitoUserToAuthUser(cognitoUser: any): AuthUser {
  return {
    sub: cognitoUser.userId || cognitoUser.sub || '',
    username: cognitoUser.username || '',
    name: cognitoUser.signInDetails?.loginId || cognitoUser.attributes?.name || '',
    email: cognitoUser.attributes?.email || '',
    phoneNumber: cognitoUser.attributes?.phone_number || '',
  };
}

export const authService = {
  async login(username: string, password: string): Promise<AuthUser> {
    try {
      await signIn({
        username,
        password,
      });

      // Retrieve current user with attributes
      const cognitoUser = await getCurrentUser();
      return mapCognitoUserToAuthUser(cognitoUser);
    } catch (error: any) {
      const message = error?.message || 'Sign in failed';
      throw new Error(message);
    }
  },

  async register(
    username: string,
    password: string,
    name: string,
    email: string,
    phoneNumber: string
  ): Promise<AuthUser> {
    try {
      await signUp({
        username,
        password,
        options: {
          userAttributes: {
            email,
            name,
            phone_number: phoneNumber,
          },
        },
      });

      return {
        sub: '',
        username,
        name,
        email,
        phoneNumber,
      };
    } catch (error: any) {
      const message = error?.message || 'Sign up failed';
      throw new Error(message);
    }
  },

  async logout(): Promise<void> {
    try {
      await signOut();
    } catch (error: any) {
      console.error('Logout error:', error);
      // Continue logout even if there's an error
    }
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const cognitoUser = await getCurrentUser();
      if (!cognitoUser) {
        return null;
      }
      return mapCognitoUserToAuthUser(cognitoUser);
    } catch (error) {
      // User is not authenticated
      return null;
    }
  },

  async refreshUser(): Promise<AuthUser | null> {
    return await authService.getCurrentUser();
  },
};

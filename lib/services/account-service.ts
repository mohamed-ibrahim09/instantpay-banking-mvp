import type { Account } from '../types';
import { mockAccount } from './mock-data';

export const accountService = {
  async getAccount(): Promise<Account> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockAccount;
  },

  async updateAccount(account: Partial<Account>): Promise<Account> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    return { ...mockAccount, ...account };
  },
};

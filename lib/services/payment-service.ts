import type { Transaction } from '../types';
import { mockTransactions } from './mock-data';

export const paymentService = {
  async getTransactions(): Promise<Transaction[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockTransactions;
  },

  async sendMoney(recipientEmail: string, amount: number, description: string): Promise<Transaction> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    if (!recipientEmail || amount <= 0) {
      throw new Error('Invalid transaction details');
    }
    
    const newTransaction: Transaction = {
      id: 'trans-' + Date.now(),
      userId: 'user-1',
      type: 'sent',
      amount,
      currency: 'USD',
      description,
      recipientEmail,
      recipientName: recipientEmail.split('@')[0],
      status: 'completed',
      timestamp: new Date().toISOString(),
    };
    
    return newTransaction;
  },

  async getTransactionDetails(id: string): Promise<Transaction | null> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockTransactions.find(t => t.id === id) || null;
  },
};

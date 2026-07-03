'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Transaction, TransactionContextType } from '../types';
import { paymentService } from '../services/payment-service';

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    try {
      const transactionData = await paymentService.getTransactions();
      setTransactions(transactionData);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const sendMoney = useCallback(async (recipientEmail: string, amount: number, description: string) => {
    setIsLoading(true);
    try {
      await paymentService.sendMoney(recipientEmail, amount, description);
      await fetchTransactions();
    } finally {
      setIsLoading(false);
    }
  }, [fetchTransactions]);

  const value: TransactionContextType = {
    transactions,
    isLoading,
    fetchTransactions,
    sendMoney,
  };

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}

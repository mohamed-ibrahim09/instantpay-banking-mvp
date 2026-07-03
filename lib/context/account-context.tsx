'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Account, AccountContextType } from '../types';
import { accountService } from '../services/account-service';

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccount = useCallback(async () => {
    setIsLoading(true);
    try {
      const accountData = await accountService.getAccount();
      setAccount(accountData);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: AccountContextType = {
    account,
    isLoading,
    fetchAccount,
  };

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (context === undefined) {
    throw new Error('useAccount must be used within an AccountProvider');
  }
  return context;
}

'use client';

import { AuthProvider } from '@/lib/context/auth-context';
import { AccountProvider } from '@/lib/context/account-context';
import { TransactionProvider } from '@/lib/context/transaction-context';
import { NotificationProvider } from '@/lib/context/notification-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AccountProvider>
        <TransactionProvider>
          <NotificationProvider>
            {children}
          </NotificationProvider>
        </TransactionProvider>
      </AccountProvider>
    </AuthProvider>
  );
}

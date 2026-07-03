'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/context/auth-context';
import { useAccount } from '@/lib/context/account-context';
import { useTransactions } from '@/lib/context/transaction-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  ArrowDownLeft,
  Send,
  TrendingUp,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useState } from 'react';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { account, fetchAccount } = useAccount();
  const { transactions, fetchTransactions } = useTransactions();
  const [hideBalance, setHideBalance] = useState(false);

  useEffect(() => {
    fetchAccount();
    fetchTransactions();
  }, [fetchAccount, fetchTransactions]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-accent"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const recentTransactions = transactions.slice(0, 5);
  const sentAmount = transactions
    .filter(t => t.type === 'sent')
    .reduce((sum, t) => sum + t.amount, 0);
  const receivedAmount = transactions
    .filter(t => t.type === 'received')
    .reduce((sum, t) => sum + t.amount, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome, {user?.name || 'User'}
          </h1>
          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
            <p>Email: {user?.email || 'N/A'}</p>
            <p>Phone: {user?.phoneNumber || 'N/A'}</p>
          </div>
        </div>
        <Link href="/app/send">
          <Button className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90 md:w-auto">
            <Send className="h-4 w-4" />
            Send Money
          </Button>
        </Link>
      </div>

      {/* Balance Card */}
      <Card className="border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Balance</p>
            <div className="mt-2 flex items-center gap-2">
              <h2 className="text-4xl font-bold text-foreground">
                {hideBalance ? '••••••' : formatCurrency(account?.balance || 0)}
              </h2>
              <button
                onClick={() => setHideBalance(!hideBalance)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {hideBalance ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {account?.accountType.charAt(0).toUpperCase()}{account?.accountType.slice(1)} Account
            </p>
          </div>
          <div className="rounded-lg bg-accent/10 p-3">
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Sent Card */}
        <Card className="border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Money Sent</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {formatCurrency(sentAmount)}
              </p>
            </div>
            <div className="rounded-lg bg-destructive/10 p-3">
              <ArrowUpRight className="h-6 w-6 text-destructive" />
            </div>
          </div>
        </Card>

        {/* Received Card */}
        <Card className="border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Money Received</p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {formatCurrency(receivedAmount)}
              </p>
            </div>
            <div className="rounded-lg bg-accent/10 p-3">
              <ArrowDownLeft className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Recent Transactions
          </h3>
          <Link
            href="/app/history"
            className="text-sm text-accent hover:text-accent/80 transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="space-y-3">
          {recentTransactions.length > 0 ? (
            recentTransactions.map(transaction => (
              <div
                key={transaction.id}
                className="flex items-center justify-between border-b border-border/30 py-3 last:border-0"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className={`rounded-full p-2 ${
                      transaction.type === 'sent' || transaction.type === 'withdrawal'
                        ? 'bg-destructive/10'
                        : 'bg-accent/10'
                    }`}
                  >
                    {transaction.type === 'sent' || transaction.type === 'withdrawal' ? (
                      <ArrowUpRight className="h-4 w-4 text-destructive" />
                    ) : (
                      <ArrowDownLeft className="h-4 w-4 text-accent" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground truncate">
                      {transaction.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {transaction.recipientName || 'Transfer'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      transaction.type === 'sent' || transaction.type === 'withdrawal'
                        ? 'text-destructive'
                        : 'text-accent'
                    }`}
                  >
                    {transaction.type === 'sent' || transaction.type === 'withdrawal'
                      ? '-'
                      : '+'}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(transaction.timestamp)}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No transactions yet
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}

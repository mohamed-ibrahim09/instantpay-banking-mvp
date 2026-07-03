'use client';

import { useEffect, useState, useMemo } from 'react';
import { useTransactions } from '@/lib/context/transaction-context';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Filter,
} from 'lucide-react';

type FilterType = 'all' | 'sent' | 'received' | 'deposit' | 'withdrawal';

export default function HistoryPage() {
  const { transactions, fetchTransactions } = useTransactions();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<FilterType>('all');

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.description.toLowerCase().includes(query) ||
          (t.recipientName && t.recipientName.toLowerCase().includes(query)) ||
          (t.recipientEmail && t.recipientEmail.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [transactions, searchQuery, filterType]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    });
  };

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: Record<string, typeof filteredTransactions> = {};

    filteredTransactions.forEach(transaction => {
      const dateKey = formatDate(transaction.timestamp);
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(transaction);
    });

    return groups;
  }, [filteredTransactions]);

  const filterButtons: Array<{ label: string; value: FilterType }> = [
    { label: 'All', value: 'all' },
    { label: 'Sent', value: 'sent' },
    { label: 'Received', value: 'received' },
    { label: 'Deposit', value: 'deposit' },
    { label: 'Withdrawal', value: 'withdrawal' },
  ];

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Transaction History</h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all your transactions
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="border-border bg-card p-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by description, name, or email..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="border-border pl-10"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <Filter className="h-5 w-5 text-muted-foreground self-center" />
          {filterButtons.map(btn => (
            <button
              key={btn.value}
              onClick={() => setFilterType(btn.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filterType === btn.value
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-background text-foreground hover:border-accent'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Transactions */}
      {filteredTransactions.length > 0 ? (
        <div className="space-y-4">
          {Object.entries(groupedTransactions).map(([dateKey, dayTransactions]) => (
            <div key={dateKey}>
              {/* Date Header */}
              <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
                {dateKey}
              </h3>

              {/* Transactions for this date */}
              <div className="space-y-2">
                {dayTransactions.map(transaction => (
                  <Card
                    key={transaction.id}
                    className="border-border bg-card p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      {/* Left Side - Icon and Description */}
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div
                          className={`rounded-full p-2 flex-shrink-0 ${
                            transaction.type === 'sent' || transaction.type === 'withdrawal'
                              ? 'bg-destructive/10'
                              : 'bg-accent/10'
                          }`}
                        >
                          {transaction.type === 'sent' || transaction.type === 'withdrawal' ? (
                            <ArrowUpRight className="h-5 w-5 text-destructive" />
                          ) : (
                            <ArrowDownLeft className="h-5 w-5 text-accent" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-foreground truncate">
                            {transaction.description}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {transaction.recipientName || transaction.recipientEmail || 'Transfer'}
                          </p>
                          {transaction.status === 'pending' && (
                            <p className="mt-1 text-xs text-yellow-600 dark:text-yellow-500">
                              Pending...
                            </p>
                          )}
                          {transaction.status === 'failed' && (
                            <p className="mt-1 text-xs text-destructive">
                              Failed
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right Side - Amount */}
                      <div className="text-right flex-shrink-0">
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
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">
            {searchQuery || filterType !== 'all'
              ? 'No transactions match your filters'
              : 'No transactions yet'}
          </p>
        </Card>
      )}
    </div>
  );
}

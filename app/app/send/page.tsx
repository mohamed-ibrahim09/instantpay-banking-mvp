'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAccount } from '@/lib/context/account-context';
import { useTransactions } from '@/lib/context/transaction-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  ArrowLeft,
  Send,
  AlertCircle,
  CheckCircle,
  Loader,
} from 'lucide-react';

export default function SendPage() {
  const router = useRouter();
  const { account } = useAccount();
  const { sendMoney } = useTransactions();

  const [recipientEmail, setRecipientEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!recipientEmail || !amount || !description) {
      setError('Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (numAmount > (account?.balance || 0)) {
      setError('Insufficient balance');
      return;
    }

    setIsLoading(true);

    try {
      await sendMoney(recipientEmail, numAmount, description);
      setShowSuccess(true);
      setTimeout(() => {
        router.push('/app/dashboard');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transfer failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border bg-card p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-accent/10 p-3">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Money Sent Successfully
          </h2>
          <p className="mt-2 text-muted-foreground">
            {formatCurrency(parseFloat(amount))} has been sent to {recipientEmail}
          </p>
          <Button
            onClick={() => router.push('/app/dashboard')}
            className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Back to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-3xl font-bold text-foreground">Send Money</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form Card */}
        <div className="lg:col-span-2">
          <Card className="border-border bg-card p-6">
            {/* Error Message */}
            {error && (
              <div className="mb-6 flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3">
                <AlertCircle className="h-5 w-5 text-destructive" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Recipient Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Recipient Email Address
                </label>
                <Input
                  type="email"
                  placeholder="recipient@example.com"
                  value={recipientEmail}
                  onChange={e => setRecipientEmail(e.target.value)}
                  disabled={isLoading}
                  className="border-border"
                />
                <p className="text-xs text-muted-foreground">
                  The email address of the person you want to send money to
                </p>
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground">
                    $
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    disabled={isLoading}
                    className="border-border pl-7"
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Description
                </label>
                <Input
                  type="text"
                  placeholder="e.g., Rent, Dinner, Loan repayment"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  disabled={isLoading}
                  className="border-border"
                />
                <p className="text-xs text-muted-foreground">
                  What is this transfer for?
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {isLoading ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Money
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <Card className="border-border bg-card p-6 sticky top-4 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Summary</h3>

            {/* Available Balance */}
            <div className="space-y-1 border-b border-border/30 pb-4">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(account?.balance || 0)}
              </p>
            </div>

            {/* Transfer Details */}
            <div className="space-y-3 border-b border-border/30 pb-4">
              {amount && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Transfer Amount</span>
                  <span className="font-medium text-foreground">
                    {formatCurrency(parseFloat(amount) || 0)}
                  </span>
                </div>
              )}
              {amount && (
                <>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Fee</span>
                    <span className="font-medium text-foreground">Free</span>
                  </div>
                  <div className="flex justify-between border-t border-border/30 pt-3">
                    <span className="font-medium text-foreground">Total</span>
                    <span className="font-bold text-foreground">
                      {formatCurrency(parseFloat(amount) || 0)}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Info */}
            <div className="space-y-2 bg-muted/30 rounded-lg p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Transfers are:
              </p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                <li>• Instant</li>
                <li>• Secure</li>
                <li>• Fee-free</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

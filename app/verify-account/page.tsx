'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { CreditCard, AlertCircle, Loader, CheckCircle2 } from 'lucide-react';

export default function VerifyAccountPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { confirmSignUp, resendConfirmationCode } = useAuth();
  
  const email = searchParams.get('email') || '';
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  useEffect(() => {
    if (!email) {
      router.push('/register');
    }
  }, [email, router]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await confirmSignUp(email, code);
      setIsVerified(true);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    setError('');
    setResendMessage('');

    try {
      await resendConfirmationCode(email);
      setResendMessage('Verification code sent! Check your email.');
      setCode('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend code');
    } finally {
      setResendLoading(false);
    }
  };

  if (!email) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border-border bg-card p-8">
        {/* Logo */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
            <CreditCard className="h-7 w-7 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">InstantPay</span>
        </div>

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">Verify Your Email</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;ve sent a verification code to<br />
            <span className="font-semibold">{email}</span>
          </p>
        </div>

        {isVerified ? (
          <>
            {/* Success Message */}
            <div className="mb-6 flex items-center gap-3 rounded-lg bg-green-50 p-4 dark:bg-green-950">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <div className="text-sm text-green-700 dark:text-green-200">
                Email verified successfully! Redirecting to login...
              </div>
            </div>
          </>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 dark:bg-red-950">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span className="text-sm text-red-700 dark:text-red-200">{error}</span>
              </div>
            )}

            {/* Success Message */}
            {resendMessage && (
              <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4 dark:bg-green-950">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-sm text-green-700 dark:text-green-200">{resendMessage}</span>
              </div>
            )}

            {/* Verification Code Input */}
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-foreground">
                Verification Code
              </label>
              <Input
                id="code"
                type="text"
                placeholder="000000"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={6}
                className="mt-2"
                disabled={isLoading}
                autoComplete="off"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Enter the 6-digit code sent to your email
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!code || isLoading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {isLoading ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Email'
              )}
            </Button>

            {/* Resend Code */}
            <div className="border-t border-border pt-4 text-center">
              <p className="text-sm text-muted-foreground">Didn&apos;t receive the code?</p>
              <Button
                type="button"
                variant="ghost"
                onClick={handleResend}
                disabled={resendLoading}
                className="mt-2 text-accent hover:text-accent/90"
              >
                {resendLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Resend Code'
                )}
              </Button>
            </div>
          </form>
        )}

        {/* Footer Link */}
        {!isVerified && (
          <div className="mt-6 border-t border-border pt-4 text-center text-sm text-muted-foreground">
            Need help?{' '}
            <Link href="/login" className="text-accent hover:underline">
              Go back to login
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
}

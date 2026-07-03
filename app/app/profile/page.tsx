'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/auth-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Mail, Phone, Key, LogOut, Copy } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-accent"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-4">Not authenticated</p>
          <Button onClick={() => router.push('/login')}>Go to Login</Button>
        </div>
      </div>
    );
  }

  const profileFields = [
    {
      label: 'Full Name',
      value: user.name,
      icon: User,
      copyable: true,
    },
    {
      label: 'Username',
      value: user.username || user.email,
      icon: User,
      copyable: true,
    },
    {
      label: 'Email',
      value: user.email,
      icon: Mail,
      copyable: true,
    },
    {
      label: 'Phone Number',
      value: user.phoneNumber || 'Not provided',
      icon: Phone,
      copyable: !!user.phoneNumber,
    },
    {
      label: 'User ID (sub)',
      value: user.sub,
      icon: Key,
      copyable: true,
      monospace: true,
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Profile</h1>
        <p className="mt-1 text-muted-foreground">
          Your Cognito authentication details
        </p>
      </div>

      {/* Profile Header Card */}
      <Card className="border-border bg-card p-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <User className="h-8 w-8 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
              <p className="text-sm text-muted-foreground">@{user.username || user.email}</p>
            </div>
          </div>

          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-destructive text-destructive hover:bg-destructive/10 w-full md:w-auto gap-2"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </Card>

      {/* Account Information Card */}
      <Card className="border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">
          Account Information
        </h3>

        <div className="space-y-4">
          {profileFields.map((field) => {
            const IconComponent = field.icon;
            return (
              <div
                key={field.label}
                className="flex items-center justify-between border-b border-border/30 pb-4 last:border-0"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <IconComponent className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {field.label}
                    </p>
                    <p
                      className={`mt-1 break-all text-foreground ${
                        field.monospace ? 'font-mono text-sm' : 'font-medium'
                      }`}
                    >
                      {field.value}
                    </p>
                  </div>
                </div>
                {field.copyable && (
                  <button
                    onClick={() => copyToClipboard(field.value, field.label)}
                    className="ml-2 flex-shrink-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                    title="Copy to clipboard"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                )}
                {copiedField === field.label && (
                  <span className="ml-2 text-xs text-accent flex-shrink-0">Copied!</span>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Authentication Status Card */}
      <Card className="border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Authentication Status
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Provider</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10">
              <span className="h-2 w-2 bg-accent rounded-full"></span>
              <span className="font-medium text-accent">AWS Cognito</span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Session Status</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10">
              <span className="h-2 w-2 bg-green-500 rounded-full"></span>
              <span className="font-medium text-green-500">Active</span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Email Verification</span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10">
              <span className="h-2 w-2 bg-green-500 rounded-full"></span>
              <span className="font-medium text-green-500">Verified</span>
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

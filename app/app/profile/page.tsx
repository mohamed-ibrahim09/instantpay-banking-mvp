'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/auth-context';
import { useAccount } from '@/lib/context/account-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  User,
  Mail,
  Phone,
  CreditCard,
  DollarSign,
  Shield,
  LogOut,
  ArrowRight,
} from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { account } = useAccount();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  if (!user || !account) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-accent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Profile</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your account settings and information
        </p>
      </div>

      {/* Profile Card */}
      <Card className="border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
          {/* Avatar */}
          <img
            src={user.avatar}
            alt={user.name}
            className="h-24 w-24 rounded-full object-cover"
          />

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
            <p className="text-muted-foreground">{user.email}</p>
            <div className="mt-3 inline-block rounded-full bg-accent/10 px-3 py-1">
              <span className="text-sm font-medium text-accent">
                {account.accountType.charAt(0).toUpperCase()}
                {account.accountType.slice(1)} Account
              </span>
            </div>
          </div>

          {/* Action Button */}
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

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Account Information */}
        <Card className="border-border bg-card p-6 space-y-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <User className="h-5 w-5" />
            Account Information
          </h3>

          <div className="space-y-4">
            {/* Name */}
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <span className="text-muted-foreground">Full Name</span>
              <span className="font-medium text-foreground">{user.name}</span>
            </div>

            {/* Email */}
            <div className="flex items-start justify-between border-b border-border/30 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Email</span>
              </div>
              <span className="font-medium text-foreground">{user.email}</span>
            </div>

            {/* Phone */}
            <div className="flex items-start justify-between border-b border-border/30 pb-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Phone</span>
              </div>
              <span className="font-medium text-foreground">{user.phone}</span>
            </div>

            {/* Member Since */}
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Member Since</span>
              <span className="font-medium text-foreground">
                {new Date(account.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                })}
              </span>
            </div>
          </div>

          <Button variant="outline" className="w-full border-border mt-2">
            Edit Profile
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Card>

        {/* Bank Account Details */}
        <Card className="border-border bg-card p-6 space-y-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <CreditCard className="h-5 w-5" />
            Bank Details
          </h3>

          <div className="space-y-4">
            {/* Account Number */}
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <span className="text-muted-foreground">Account Number</span>
              <span className="font-mono font-medium text-foreground">
                {user.accountNumber}
              </span>
            </div>

            {/* Routing Number */}
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <span className="text-muted-foreground">Routing Number</span>
              <span className="font-mono font-medium text-foreground">
                {user.routingNumber}
              </span>
            </div>

            {/* Account Type */}
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <span className="text-muted-foreground">Account Type</span>
              <span className="font-medium text-foreground">
                {account.accountType.charAt(0).toUpperCase()}
                {account.accountType.slice(1)}
              </span>
            </div>

            {/* Currency */}
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Currency</span>
              <span className="font-medium text-foreground">{account.currency}</span>
            </div>
          </div>
        </Card>

        {/* Security */}
        <Card className="border-border bg-card p-6 space-y-4 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Shield className="h-5 w-5" />
            Security & Privacy
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-border/30 pb-3">
              <div>
                <p className="font-medium text-foreground">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Button variant="outline" className="border-border">
                Enable
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Change Password</p>
                <p className="text-sm text-muted-foreground">
                  Update your password regularly
                </p>
              </div>
              <Button variant="outline" className="border-border">
                Change
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="border-border bg-card p-6 space-y-4 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <DollarSign className="h-5 w-5" />
            Quick Actions
          </h3>

          <div className="grid gap-2 sm:grid-cols-3">
            <Button variant="outline" className="border-border">
              Download Statements
            </Button>
            <Button variant="outline" className="border-border">
              Report Issue
            </Button>
            <Button variant="outline" className="border-border">
              Help Center
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

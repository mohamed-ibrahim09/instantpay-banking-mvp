// Cognito authenticated user data
export interface AuthUser {
  sub: string;
  username: string;
  name: string;
  email: string;
  phoneNumber: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  accountNumber?: string;
  routingNumber?: string;
  country?: string;
  accountType?: string;
  balance?: number;
}

export interface Account {
  id: string;
  userId: string;
  balance: number;
  accountType: 'checking' | 'savings';
  currency: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'sent' | 'received' | 'deposit' | 'withdrawal';
  amount: number;
  currency: string;
  description: string;
  recipientName?: string;
  recipientEmail?: string;
  status: 'completed' | 'pending' | 'failed';
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'security' | 'promotion' | 'system';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  actionUrl?: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  refreshUser: () => Promise<void>;
  login: (username: string, password: string) => Promise<void>;
  register: (
    username: string,
    password: string,
    name: string,
    email: string,
    phoneNumber: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export interface AccountContextType {
  account: Account | null;
  isLoading: boolean;
  fetchAccount: () => Promise<void>;
}

export interface TransactionContextType {
  transactions: Transaction[];
  isLoading: boolean;
  fetchTransactions: () => Promise<void>;
  sendMoney: (recipientEmail: string, amount: number, description: string) => Promise<void>;
}

export interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}

# AWS Cognito User Profile - Code Examples

## 1. Using useAuth Hook in Components

### Display Current User

```tsx
import { useAuth } from '@/lib/context/auth-context';

export function UserProfile() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <div>Loading user...</div>;
  }

  if (!isAuthenticated) {
    return <div>Not logged in</div>;
  }

  return (
    <div>
      <h2>{user?.name}</h2>
      <p>Email: {user?.email}</p>
      <p>Phone: {user?.phoneNumber}</p>
      <p>User ID: {user?.sub}</p>
    </div>
  );
}
```

### Handle Logout

```tsx
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/auth-context';

export function LogoutButton() {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return <button onClick={handleLogout}>Sign Out</button>;
}
```

## 2. Authentication Service Examples

### Login User

```tsx
// In a login form
const { login } = useAuth();

const handleLogin = async (username: string, password: string) => {
  try {
    await login(username, password);
    // User context is updated automatically
    // Component re-renders with new user data
  } catch (error) {
    console.error('Login failed:', error);
  }
};
```

### Register New User

```tsx
// In a registration form
const { register } = useAuth();

const handleRegister = async (
  username: string,
  password: string,
  name: string,
  email: string,
  phoneNumber: string
) => {
  try {
    await register(username, password, name, email, phoneNumber);
    // Redirect to login page
    router.push('/login');
  } catch (error) {
    console.error('Registration failed:', error);
  }
};
```

### Refresh User Data

```tsx
// Refresh user information from Cognito
const { refreshUser } = useAuth();

const handleRefreshUser = async () => {
  try {
    await refreshUser();
    // User data is updated in context
  } catch (error) {
    console.error('Failed to refresh user:', error);
  }
};
```

## 3. Protected Routes

### Protected Layout

```tsx
// app/app/layout.tsx
import { useAuth } from '@/lib/context/auth-context';
import { redirect } from 'next/navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated) {
    redirect('/login');
  }

  return <>{children}</>;
}
```

## 4. Conditional Rendering

### Show Different UI Based on Auth

```tsx
import { useAuth } from '@/lib/context/auth-context';

export function Header() {
  const { user, isAuthenticated } = useAuth();

  return (
    <header>
      <nav>
        {isAuthenticated ? (
          <>
            <span>Welcome, {user?.name}</span>
            <button>Sign Out</button>
          </>
        ) : (
          <>
            <a href="/login">Sign In</a>
            <a href="/register">Sign Up</a>
          </>
        )}
      </nav>
    </header>
  );
}
```

## 5. Form Submission Example

### Complete Registration Flow

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/context/auth-context';

export function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    email: '',
    phoneNumber: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(
        formData.username,
        formData.password,
        formData.name,
        formData.email,
        formData.phoneNumber
      );
      // Registration successful
      router.push('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        disabled={loading}
      />
      
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        disabled={loading}
      />
      
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        disabled={loading}
      />
      
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        disabled={loading}
      />
      
      <input
        type="tel"
        name="phoneNumber"
        placeholder="Phone Number"
        value={formData.phoneNumber}
        onChange={handleChange}
        disabled={loading}
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating Account...' : 'Sign Up'}
      </button>
    </form>
  );
}
```

## 6. Dashboard Example

### Complete Dashboard Implementation

```tsx
'use client';

import { useAuth } from '@/lib/context/auth-context';

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Welcome, {user?.name}</h1>
        <p>Email: {user?.email}</p>
        <p>Phone: {user?.phoneNumber || 'Not provided'}</p>
      </header>

      <section className="user-info">
        <h2>Your Information</h2>
        <div>
          <strong>Username:</strong> {user?.username}
        </div>
        <div>
          <strong>User ID:</strong> {user?.sub}
        </div>
        <div>
          <strong>Email:</strong> {user?.email}
        </div>
        <div>
          <strong>Phone:</strong> {user?.phoneNumber || 'Not provided'}
        </div>
      </section>
    </div>
  );
}
```

## 7. Profile Page with Copy Feature

### Copy to Clipboard

```tsx
import { useState } from 'react';

export function ProfileField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  return (
    <div className="profile-field">
      <label>{label}</label>
      <div className="flex gap-2">
        <span>{value}</span>
        <button onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
```

## 8. Auth State Management

### Using Auth State in Effects

```tsx
import { useEffect } from 'react';
import { useAuth } from '@/lib/context/auth-context';

export function UserActivityLogger() {
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      console.log(`User ${user.username} logged in`);
      // Send to analytics, etc.
    }
  }, [user, isAuthenticated]);

  return null; // This is just for side effects
}
```

## 9. Error Handling

### Handle Auth Errors Gracefully

```tsx
'use client';

import { useAuth } from '@/lib/context/auth-context';
import { useState } from 'react';

export function LoginForm() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (username: string, password: string) => {
    try {
      setError(null);
      await login(username, password);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred');
      }
    }
  };

  return (
    <>
      {error && (
        <div role="alert" className="error-message">
          {error}
        </div>
      )}
      {/* Form inputs... */}
    </>
  );
}
```

## 10. Real-time User Display

### Update on User Change

```tsx
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/context/auth-context';

export function UserGreeting() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    if (user?.name) {
      setGreeting(`Welcome back, ${user.name}! 👋`);
    }
  }, [user?.name]);

  return <h1>{greeting}</h1>;
}
```

## Best Practices

1. **Always check loading state** before displaying user data
2. **Use try-catch** when calling auth methods
3. **Redirect on logout** to prevent accessing protected pages
4. **Validate data** before displaying (handle missing fields)
5. **Store user ID** for API calls, not relying on stored user object
6. **Refresh user** after operations that might change user data
7. **Log errors** for debugging but don't expose sensitive info
8. **Use TypeScript** to catch type errors at compile time


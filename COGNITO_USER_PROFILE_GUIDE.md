# AWS Cognito User Profile State Management Guide

## Overview

This guide documents the implementation of user profile state management using AWS Cognito and Amplify v6 in your Next.js application. The system retrieves and displays authenticated user information throughout the app.

## Architecture

### User Data Flow

```
AWS Cognito User
    ↓
authService.getCurrentUser()
    ↓
mapCognitoUserToAuthUser()
    ↓
AuthContext (user state)
    ↓
Components (Dashboard, Profile, Navbar)
```

## Implementation Details

### 1. AuthUser Interface (`lib/types.ts`)

```typescript
export interface AuthUser {
  sub: string;              // Cognito User ID
  username: string;         // Username
  name: string;            // Full name
  email: string;           // Email address
  phoneNumber: string;     // Phone number
}
```

**Key Properties:**
- `sub`: Unique Cognito user identifier (UUID)
- `username`: Username used for login
- `name`: User's full name from attributes
- `email`: Email address
- `phoneNumber`: Phone number (from `phone_number` attribute in Cognito)

### 2. Auth Service (`lib/services/auth-service.ts`)

#### User Attribute Mapping

The `mapCognitoUserToAuthUser()` function extracts Cognito attributes and maps them to the AuthUser interface:

```typescript
function mapCognitoUserToAuthUser(cognitoUser: any): AuthUser {
  return {
    sub: cognitoUser.userId || cognitoUser.sub || '',
    username: cognitoUser.username || '',
    name: cognitoUser.signInDetails?.loginId || cognitoUser.attributes?.name || '',
    email: cognitoUser.attributes?.email || '',
    phoneNumber: cognitoUser.attributes?.phone_number || '',
  };
}
```

#### API Methods

**`login(username, password)`**
- Signs in user with Cognito
- Retrieves current user with attributes
- Returns AuthUser object

**`register(username, password, name, email, phoneNumber)`**
- Creates new Cognito user with attributes
- Returns AuthUser object for post-signup flow

**`logout()`**
- Signs out from Cognito
- Clears session

**`getCurrentUser()`**
- Retrieves currently authenticated user
- Returns AuthUser or null
- Used for session restoration

**`refreshUser()`**
- Refreshes user data from Cognito
- Updates AuthUser object

### 3. Auth Context (`lib/context/auth-context.tsx`)

The AuthContext provides global access to:

```typescript
export interface AuthContextType {
  user: AuthUser | null;           // Current authenticated user
  loading: boolean;                // Loading state during auth operations
  isAuthenticated: boolean;        // Is user logged in?
  refreshUser: () => Promise<void>;     // Refresh user data
  login: (username, password) => Promise<void>;
  register: (...) => Promise<void>;
  logout: () => Promise<void>;
}
```

#### Key Features

- **Session Restoration**: On app load, `restoreSession()` checks Cognito for existing session
- **Error Handling**: Catches and logs errors, doesn't crash app
- **Loading States**: `loading` flag indicates when auth operations are in progress

### 4. Dashboard Page (`app/app/dashboard/page.tsx`)

Displays user welcome message with authenticated data:

```tsx
<h1>Welcome, {user?.name}</h1>
<p>Email: {user?.email}</p>
<p>Phone: {user?.phoneNumber}</p>
```

**Features:**
- Loading spinner while user data is retrieved
- Graceful fallbacks (e.g., "User" if name is missing)
- Real Cognito attributes, not mock data

### 5. Profile Page (`app/app/profile/page.tsx`)

Complete user profile with all Cognito attributes:

```
Name (from user.name)
Username (from user.username)
Email (from user.email)
Phone Number (from user.phoneNumber)
User ID (from user.sub)
```

**Features:**
- Copy-to-clipboard for all fields
- Authentication status display
- Session information
- Logout functionality with redirect

### 6. Navigation Components

#### Sidebar (`components/sidebar.tsx`)
- Displays user name and email
- Shows user initials avatar
- Logout button with redirect

#### Mobile Nav (`components/mobile-nav.tsx`)
- Same user display as sidebar
- Mobile-responsive menu
- Logout functionality

## Session Persistence

The `restoreSession()` effect in AuthProvider:

```typescript
useEffect(() => {
  const restoreSession = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } finally {
      setLoading(false);
    }
  };
  restoreSession();
}, []);
```

**On Page Refresh:**
1. AuthProvider mounts
2. Calls `authService.getCurrentUser()`
3. Cognito checks for existing session token
4. If valid, returns user with attributes
5. User sees no login screen, dashboard loads normally

## User Registration Flow

1. User fills signup form (username, password, name, email, phone)
2. `register()` called with all fields
3. Cognito creates user with attributes
4. User is redirected to confirm email
5. After confirmation, can login
6. On login, all attributes are retrieved and stored in context

## Error Handling

**Missing Attributes:**
- All fields have fallbacks
- Phone number shows "Not provided" if missing
- Name uses username as fallback

**Network Failures:**
- getCurrentUser() returns null
- App redirects to login
- Friendly error messages shown

**Expired Sessions:**
- Session token expires in Cognito
- Next API call fails
- User is redirected to login

## Production Considerations

### Environment Variables

Required in `.env.local`:
```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=your-pool-id
NEXT_PUBLIC_CLIENT_ID=your-client-id
```

### TypeScript Strict Mode

All code uses strict TypeScript:
- No `any` types (except for Cognito SDK responses)
- Full type safety on user attributes
- Compile-time error checking

### Performance

- `loading` state prevents flashing of uninitialized data
- Session restoration happens once on app load
- No unnecessary re-renders of user data

### Security

- No mock user data in production
- All attributes come directly from Cognito
- Sensitive IDs (sub) never logged
- Logout clears all local auth state

## File Changes Summary

| File | Changes |
|------|---------|
| `lib/types.ts` | Added `AuthUser` interface, updated `AuthContextType` |
| `lib/services/auth-service.ts` | Rewrote to use Cognito APIs, added `mapCognitoUserToAuthUser()` |
| `lib/context/auth-context.tsx` | Updated to use `AuthUser`, added `refreshUser()`, added session restoration |
| `app/app/dashboard/page.tsx` | Added loading state, display email and phone |
| `app/app/profile/page.tsx` | Complete rewrite to show all Cognito attributes |
| `components/sidebar.tsx` | Use Cognito user data instead of avatar, add logout redirect |
| `components/mobile-nav.tsx` | Use Cognito user data, add logout redirect |

## Testing Checklist

- [ ] Login with valid credentials → dashboard shows user name, email, phone
- [ ] Refresh page → user data persists, no redirect to login
- [ ] Visit profile page → all Cognito attributes display correctly
- [ ] Click logout → redirected to login page
- [ ] Logout and login as different user → UI updates with new user data
- [ ] Copy buttons on profile → text copies to clipboard
- [ ] Mobile view → navbar displays user info and logout button
- [ ] Missing phone number → shows "Not provided"
- [ ] Logout then try to access dashboard → redirected to login

## Troubleshooting

**User data not showing?**
- Check Amplify is configured with correct credentials
- Verify Cognito user has name, email, phone_number attributes
- Check browser console for errors

**Session not persisting?**
- Ensure Cognito session tokens are being stored
- Check localStorage/sessionStorage aren't cleared
- Verify `getCurrentUser()` returns valid user

**Logout not working?**
- Check router.push('/login') is executed
- Verify logout() completes before redirect
- Check browser console for errors


# AWS Cognito Integration Setup Guide

## Overview

This document provides complete instructions for integrating AWS Cognito authentication into the InstantPay banking application.

## Prerequisites

- Node.js 18+ and pnpm
- AWS Account with Cognito User Pool already created
- Cognito User Pool ID and Client ID

## Credentials Provided

```
AWS Region: us-east-1
User Pool ID: us-east-1_t0iojwwU5
Client ID: 632dnbprleknvaj6k4d1ib731b
```

## Installation Steps

### 1. Install AWS Amplify Dependencies

```bash
pnpm add aws-amplify @aws-amplify/auth
```

This installs the required Amplify packages for Cognito authentication.

### 2. Environment Variables

Create or update `.env.local` in the project root:

```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=us-east-1_t0iojwwU5
NEXT_PUBLIC_CLIENT_ID=632dnbprleknvaj6k4d1ib731b
```

**Note:** These are public environment variables (prefixed with `NEXT_PUBLIC_`) because they're needed in the browser. They don't contain sensitive secrets.

### 3. Project Structure

The integration follows this structure:

```
src/
  config/
    amplify.ts           # Amplify configuration
  context/
    AuthContext.tsx      # Authentication context and hooks
  services/
    auth-service.ts      # AWS Cognito service methods
  pages/
    login/
      page.tsx           # Login page
    register/
      page.tsx           # Registration page
    verify-account/
      page.tsx           # Email verification page
```

## Features Implemented

### 1. Registration (Sign Up)

**File:** `app/register/page.tsx`

- User provides: Full Name, Email, Password
- Calls `authService.register()`
- User attributes stored in Cognito: `email`, `name`
- Redirects to email verification page

**Flow:**
```
Register Form → AWS Cognito → Verify Account Page → Email Verification
```

### 2. Email Verification

**File:** `app/verify-account/page.tsx`

- User enters 6-digit verification code
- Calls `authService.confirmSignUp()`
- Features:
  - Resend verification code functionality
  - Real-time code input
  - Success confirmation
  - Redirect to login after verification

**Flow:**
```
Verification Code → AWS Cognito Confirmation → Redirect to Login
```

### 3. Login (Sign In)

**File:** `app/login/page.tsx`

- User provides: Email, Password
- Calls `authService.login()`
- Session automatically restored on page refresh
- Redirects to Dashboard on success

**Flow:**
```
Login Form → AWS Cognito → Session Created → Dashboard
```

### 4. Logout

**File:** `app/app/profile/page.tsx`

- Sign Out button in profile page
- Calls `authService.logout()`
- Clears session
- Redirects to login page

**Flow:**
```
Sign Out → AWS Cognito Logout → Session Cleared → Login Page
```

### 5. Session Management

**File:** `lib/context/auth-context.tsx`

- Checks for existing session on app mount
- Restores user state after page refresh
- Provides authentication state to entire app

**Features:**
- `isLoading`: Indicates auth check in progress
- `isAuthenticated`: Boolean auth status
- `user`: Current user object

### 6. Protected Routes

**Implemented in:** `app/app/layout.tsx`

Protected routes (require authentication):
- `/app/dashboard`
- `/app/send`
- `/app/history`
- `/app/notifications`
- `/app/profile`

Public routes (redirect if authenticated):
- `/login`
- `/register`
- `/verify-account`

## API Reference

### AuthContext Methods

```typescript
// Login
await login(email: string, password: string): Promise<void>

// Register
await register(name: string, email: string, password: string): Promise<User>

// Confirm Email
await confirmSignUp(email: string, code: string): Promise<void>

// Resend Verification Code
await resendConfirmationCode(email: string): Promise<void>

// Logout
await logout(): Promise<void>
```

## Error Handling

The service handles these Cognito errors gracefully:

**Registration Errors:**
- `UsernameExistsException` → "Email is already registered"
- `InvalidPasswordException` → "Password does not meet requirements"

**Login Errors:**
- `UserNotConfirmedException` → "Please verify your email before logging in"
- `InvalidParameterException` → "Invalid email or password"
- `UserNotFoundException` → "User does not exist"

**Verification Errors:**
- `CodeMismatchException` → "Invalid verification code"
- `ExpiredCodeException` → "Verification code has expired"

## Running the Application

### Development

```bash
pnpm dev
```

Visit `http://localhost:3000`

### Production Build

```bash
pnpm build
pnpm start
```

## User Flow

### New User Registration

1. User clicks "Create Account"
2. Fills registration form (name, email, password)
3. Clicks "Create Account"
4. Redirected to verification page
5. Enters 6-digit code from email
6. Clicks "Verify Email"
7. Redirected to login page
8. Logs in with email and password
9. Redirected to dashboard

### Existing User Login

1. User clicks "Sign in"
2. Enters email and password
3. Clicks "Sign In"
4. Redirected to dashboard
5. Session persists on page refresh

### Logout

1. User navigates to profile page
2. Clicks "Sign Out"
3. Redirected to login page
4. Session cleared

## Troubleshooting

### Issue: "Cannot find module 'aws-amplify'"

**Solution:** Install dependencies
```bash
pnpm install
```

### Issue: Verification code not received

**Solution:** 
1. Check spam/junk folder
2. Click "Resend Code" in verification page
3. Check Cognito User Pool email settings

### Issue: "Invalid email or password" on login

**Solution:**
1. Ensure email is verified
2. Check password is correct
3. Verify email exists in Cognito User Pool

### Issue: Session not persisting after refresh

**Solution:**
1. Check browser's localStorage is not disabled
2. Verify Amplify configuration is correct
3. Ensure cookies are enabled

## AWS Cognito Configuration Checklist

- [ ] User Pool created
- [ ] User Pool ID copied
- [ ] App Client created
- [ ] App Client ID copied
- [ ] Email verification enabled
- [ ] Password policy configured
- [ ] Email sender configured (Amazon SES or custom)

## Security Considerations

1. **Environment Variables:** Public variables are safe (no secrets included)
2. **HTTPS:** Always use HTTPS in production
3. **Password Policy:** Cognito enforces strong passwords by default
4. **MFA:** Can be enabled in Cognito settings
5. **Token Expiration:** Configure in Cognito User Pool settings

## Next Steps

After authentication is working:

1. Connect account creation with Cognito
2. Store user metadata in your database
3. Implement password reset flow
4. Add social login (Google, Facebook, etc.)
5. Implement MFA (Multi-Factor Authentication)
6. Set up custom email templates

## Support

For issues with:
- **AWS Cognito:** See AWS documentation at https://docs.aws.amazon.com/cognito/
- **Amplify:** See Amplify docs at https://docs.amplify.aws/
- **This Integration:** Check error messages and verify credentials

## File Changes Summary

### New Files Created
- `lib/config/amplify.ts` - Amplify configuration
- `app/verify-account/page.tsx` - Email verification page
- `.env.example` - Environment variable template
- `.env.local` - Environment configuration (with your credentials)

### Modified Files
- `lib/services/auth-service.ts` - Updated to use AWS Cognito
- `lib/context/auth-context.tsx` - Added verification methods
- `lib/types.ts` - Updated User and AuthContextType interfaces
- `app/register/page.tsx` - Redirect to verify after registration
- `app/app/profile/page.tsx` - Added logout with redirect

### Unchanged Files
- `app/login/page.tsx` - Works with updated auth service
- All other pages and components remain compatible

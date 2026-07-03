# Quick Start Guide - AWS Cognito Integration

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
pnpm install
# Already installed: aws-amplify, @aws-amplify/auth
```

### Step 2: Environment Variables
Your `.env.local` already has the Cognito credentials:
```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=us-east-1_t0iojwwU5
NEXT_PUBLIC_CLIENT_ID=632dnbprleknvaj6k4d1ib731b
```

### Step 3: Start the App
```bash
pnpm dev
```

Open `http://localhost:3000`

## User Flows

### 🔓 Sign Up
1. Click "Create Account"
2. Enter name, email, password
3. Click "Create Account"
4. Enter verification code from email
5. Click "Verify Email"
6. Go to "Sign in"

### 🔐 Sign In
1. Enter email and password
2. Click "Sign In"
3. You're logged in!

### 🚪 Sign Out
1. Go to Profile page
2. Click "Sign Out"

## Testing Accounts

You can use any email/password combination. However:
- **Email must be real** - Verification code will be sent there
- **Password must be 8+ characters** with mixed case

## Key Files

| File | Purpose |
|------|---------|
| `lib/config/amplify.ts` | Amplify setup |
| `lib/services/auth-service.ts` | Cognito API calls |
| `lib/context/auth-context.tsx` | Auth state management |
| `.env.local` | AWS credentials |
| `app/register/page.tsx` | Sign up page |
| `app/verify-account/page.tsx` | Email verification |
| `app/login/page.tsx` | Sign in page |

## Common Tasks

### Change Password Requirements
Edit `lib/services/auth-service.ts` line 19:
```typescript
if (password.length < 8) {  // Change 8 to desired length
```

### Customize Error Messages
Edit `lib/services/auth-service.ts` in the login/register methods

### Add More User Attributes
Edit Cognito User Pool → Attributes and update:
1. `lib/services/auth-service.ts` (line 67)
2. `lib/types.ts` (User interface)

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Module not found | Run `pnpm install` |
| Verification code not received | Check spam folder, click resend |
| "Invalid credentials" on login | Ensure email is verified first |
| Session lost on refresh | Check localStorage is enabled |

## Environment Variables Explained

- `NEXT_PUBLIC_AWS_REGION` - AWS region where User Pool is
- `NEXT_PUBLIC_USER_POOL_ID` - Unique ID of your User Pool
- `NEXT_PUBLIC_CLIENT_ID` - App Client ID for web app

These are safe to expose (public).

## Next Features to Add

- [ ] Password reset
- [ ] Profile picture upload
- [ ] Social login (Google, GitHub)
- [ ] Two-factor authentication
- [ ] Change password
- [ ] Delete account

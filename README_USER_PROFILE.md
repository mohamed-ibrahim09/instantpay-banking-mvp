# AWS Cognito User Profile State Management

## Quick Start

Your application now has full user profile state management with AWS Cognito and Amplify v6. The entire frontend is user-aware and displays authenticated user information throughout the app.

## What's Ready to Use

### User Data Available Everywhere

```typescript
import { useAuth } from '@/lib/context/auth-context';

const { user, loading, isAuthenticated } = useAuth();

// Access user attributes:
user.sub              // Cognito User ID
user.username         // Login username
user.name            // Full name
user.email           // Email address
user.phoneNumber     // Phone number
```

### Pages Ready to Use

- **Dashboard** - Shows user welcome with email and phone
- **Profile** - Displays all Cognito attributes with copy-to-clipboard
- **Sidebar** - Shows user name and email
- **Mobile Nav** - Mobile-friendly user display

### Session Persistence Works

- User data persists on page refresh
- No need to login again
- Automatic session restoration on app start

## File Locations

### Documentation
- `COGNITO_USER_PROFILE_GUIDE.md` - Complete technical guide
- `COGNITO_USER_IMPLEMENTATION_SUMMARY.md` - What was implemented
- `COGNITO_CODE_EXAMPLES.md` - Code examples and best practices
- `README_USER_PROFILE.md` - This file

### Key Files Modified
- `lib/types.ts` - New `AuthUser` interface
- `lib/services/auth-service.ts` - Cognito integration
- `lib/context/auth-context.tsx` - Global auth state
- `app/app/dashboard/page.tsx` - User-aware dashboard
- `app/app/profile/page.tsx` - Profile page with all attributes
- `components/sidebar.tsx` - User navigation
- `components/mobile-nav.tsx` - Mobile navigation

## Usage Examples

### Display User Information

```tsx
const { user } = useAuth();

<div>
  <h1>Welcome, {user?.name}</h1>
  <p>Email: {user?.email}</p>
  <p>Phone: {user?.phoneNumber}</p>
</div>
```

### Handle Logout

```tsx
const { logout } = useAuth();
const router = useRouter();

const handleLogout = async () => {
  await logout();
  router.push('/login');
};
```

### Refresh User Data

```tsx
const { refreshUser } = useAuth();

await refreshUser(); // Updates user object with latest from Cognito
```

## Architecture

```
Cognito User Pool
         ↓
authService (Amplify v6 APIs)
         ↓
AuthContext (global state)
         ↓
Components (Dashboard, Profile, NavBar)
         ↓
Display user.name, user.email, user.phoneNumber, user.sub, user.username
```

## Data Flow on Login

1. User enters credentials
2. `authService.login()` authenticates with Cognito
3. `getCurrentUser()` retrieves user with attributes
4. `mapCognitoUserToAuthUser()` extracts Cognito data
5. `AuthContext` updates global user state
6. Components re-render with new user data
7. Session token stored by Amplify for persistence

## Data Flow on Page Refresh

1. App loads
2. `AuthProvider` mounts
3. `restoreSession()` effect runs
4. Calls `authService.getCurrentUser()`
5. Cognito checks for valid session token
6. If valid, returns user with attributes
7. `AuthContext` updates with user data
8. User sees dashboard with their data
9. No redirect to login required

## Key Features

✅ Production-ready code
✅ Full TypeScript support
✅ No mock data
✅ Session persistence
✅ Error handling
✅ Loading states
✅ Mobile responsive
✅ Copy-to-clipboard on profile
✅ Cognito attribute extraction
✅ User-aware navigation

## Testing Your Implementation

### Test 1: Login Flow
1. Go to `/login`
2. Sign in with Cognito credentials
3. Dashboard should show your name, email, phone
4. Navigate to `/app/profile` to see all attributes

### Test 2: Session Persistence
1. Login successfully
2. Refresh the page
3. User data should still display
4. No redirect to login should happen

### Test 3: Profile Page
1. Navigate to `/app/profile`
2. See all user attributes displayed
3. Click copy button - text should copy to clipboard
4. Check "Verified" status shows

### Test 4: Logout
1. Click logout button in sidebar or profile
2. Should redirect to `/login`
3. Trying to visit dashboard redirects to login

### Test 5: Mobile Navigation
1. View on mobile device or device view
2. Click menu icon
3. See user name and email
4. Click logout - should redirect to login

## Troubleshooting

### User data not displaying?
- Check Cognito credentials in environment variables
- Verify user has `name`, `email`, `phone_number` attributes in Cognito
- Check browser console for errors
- Try `await refreshUser()` in console

### Session not persisting?
- Check browser localStorage isn't disabled
- Verify Cognito tokens are being saved
- Check `getCurrentUser()` returns valid user
- Try clearing cache and login again

### Logout not working?
- Verify `logout()` completes before redirect
- Check `router.push('/login')` is called
- Look for errors in browser console
- Try manual redirect with `window.location.href = '/login'`

## Next Steps

1. **Customize User Attributes**
   - Update your Cognito user pool to include additional attributes
   - Update `AuthUser` interface to include new fields
   - Update `mapCognitoUserToAuthUser()` to extract new fields

2. **Add User Profile Updates**
   - Implement `updateUserAttributes()` in auth service
   - Create edit profile page
   - Handle attribute validation

3. **Add More Navigation Features**
   - User dropdown menu with profile link
   - User settings page
   - Account security settings

4. **Integrate with Backend**
   - Sync user data with your backend database
   - Store user preferences
   - Track user activity

## Environment Variables

Required in `.env.local`:

```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=your-cognito-pool-id
NEXT_PUBLIC_CLIENT_ID=your-client-id
```

Get these values from:
- AWS Console → Cognito → User Pools → Your Pool
- Pool ID from "User Pool ID" field
- Client ID from "App Integration" → "App Clients"

## Documentation Structure

- **Quick Questions?** → Start with this file
- **Need Code Examples?** → Read `COGNITO_CODE_EXAMPLES.md`
- **Want Implementation Details?** → See `COGNITO_USER_PROFILE_GUIDE.md`
- **What Changed?** → Check `COGNITO_USER_IMPLEMENTATION_SUMMARY.md`

## Support

For issues or questions:

1. Check the troubleshooting section above
2. Review code examples in `COGNITO_CODE_EXAMPLES.md`
3. Check browser console for specific errors
4. Review `COGNITO_USER_PROFILE_GUIDE.md` for architecture details

## Summary

Your application now has:
- ✅ User authentication with Cognito
- ✅ User data displayed on every page
- ✅ Session persistence across refreshes
- ✅ Profile page with all user attributes
- ✅ User-aware navigation
- ✅ Logout with proper cleanup
- ✅ Loading states during auth operations
- ✅ Full TypeScript type safety
- ✅ Production-ready error handling

You're ready to ship! 🚀


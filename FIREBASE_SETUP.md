# Firebase Setup Instructions for Playoga

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard to create your project

## Step 2: Enable Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **Get Started**
3. Enable the following sign-in methods:
   - **Email/Password**: Enable this for email authentication
   - **Google**: Enable and configure OAuth consent screen
   - **Facebook**: Enable and add your Facebook App ID and App Secret

## Step 3: Get Your Firebase Configuration

1. Go to **Project Settings** (gear icon near Project Overview)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`) to create a web app
4. Register your app with a nickname (e.g., "Playoga Web")
5. Copy the Firebase configuration object

## Step 4: Update Your Code

Open `src/lib/firebase.ts` and replace the placeholder values with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};
```

## Step 5: Configure Authorized Domains

1. In Firebase Console, go to **Authentication** > **Settings** > **Authorized domains**
2. Add your domains:
   - `localhost` (for development)
   - Your Lovable preview domain (e.g., `*.lovable.app`)
   - Your production domain (if deployed)

## Step 6: Configure OAuth Providers (Optional)

### Google OAuth
1. Go to **Authentication** > **Sign-in method** > **Google**
2. Enable the provider
3. Configure OAuth consent screen in [Google Cloud Console](https://console.cloud.google.com/)
4. Add authorized redirect URIs

### Facebook OAuth
1. Create a Facebook App at [Facebook Developers](https://developers.facebook.com/)
2. Get your App ID and App Secret
3. Add them to Firebase Authentication > Facebook provider
4. Add authorized redirect URIs in Facebook App settings

## Step 7: Test Your Authentication

1. Try signing up with email/password at `/signup`
2. Try logging in at `/login`
3. Test social login buttons (Google/Facebook)

## UTM Parameter Tracking

The authentication system automatically tracks UTM parameters from URLs:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_term`
- `utm_content`

These parameters are:
- Captured when users visit your site
- Stored in localStorage for 30 days
- Logged when users sign up or log in
- Available for analytics integration

Example URL: `https://your-domain.com?utm_source=google&utm_medium=cpc&utm_campaign=summer2024`

## Security Notes

✅ **Safe to commit**: Firebase config values (API keys, project IDs) are safe to include in your repository. These are publishable keys meant for client-side use.

✅ **Protected by domain restrictions**: Your Firebase project is protected by authorized domain settings, so only requests from your configured domains will work.

⚠️ **Enable App Check** (Recommended): For production, enable Firebase App Check to protect your backend resources from abuse.

## Troubleshooting

**Error: "Firebase: Error (auth/unauthorized-domain)"**
- Add your domain to Firebase Console > Authentication > Settings > Authorized domains

**Social login not working**
- Check that OAuth providers are properly configured
- Verify redirect URIs match in both Firebase and OAuth provider settings

**UTM parameters not tracking**
- Check browser console for errors
- Ensure localStorage is not blocked
- Verify URL contains valid UTM parameters

## Next Steps

1. Set up Firebase Analytics for user behavior tracking
2. Configure Firebase App Check for security
3. Set up Firebase Cloud Functions for server-side logic
4. Integrate with your analytics platform (Google Analytics, Mixpanel, etc.)
5. Add password reset functionality
6. Implement email verification

# 🚀 Quick Turnkey Passkey Setup

## Step 1: Create .env.local file
Create `.env.local` in your project root:
```env
REACT_APP_TURNKEY_ORGANIZATION_ID=your-actual-org-id-from-dashboard
```

## Step 2: Get Organization ID
1. Go to [Turnkey Dashboard](https://app.turnkey.com/)
2. Create/login to your organization
3. Copy the Organization ID
4. Paste it in your `.env.local` file

## Step 3: Configure Turnkey Dashboard
1. In Turnkey Dashboard, go to Settings
2. Add `http://localhost:3000` to allowed origins
3. Enable user signups for your organization

## Step 4: Restart Development Server
```bash
npm start
```

## Step 5: Test Authentication
1. Go to Portfolio page: `http://localhost:3000/portfolio`
2. Click "Sign up with passkey"
3. Follow browser prompts to create passkey

## ✅ That's it!
No API keys needed for passkey authentication. The simplified setup removes all the complexity and API key validation issues.

## 🐛 Troubleshooting
- **"Org ID Missing"**: Check your `.env.local` file
- **"Unauthorized"**: Verify Organization ID is correct
- **"Passkey not supported"**: Must be on localhost or HTTPS
- **Still having issues?**: Check browser console for detailed logs


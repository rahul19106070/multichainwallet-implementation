# Turnkey Passkey Setup Instructions

## 🚨 Critical Setup Steps

### 1. Environment Variables
Create a `.env.local` file in your project root with:

```env
# Only this is needed for client-side authentication
REACT_APP_TURNKEY_ORGANIZATION_ID=your-actual-org-id-from-dashboard

# Optional - these have sensible defaults
REACT_APP_TURNKEY_BASE_URL=https://api.turnkey.com
REACT_APP_TURNKEY_RP_ID=localhost
```

**Note:** 
- Only Organization ID is REQUIRED for passkey authentication
- No API keys needed for client-side passkey auth
- API keys are only needed for server-side operations

### 2. Get Your Turnkey Organization ID

1. Go to [Turnkey Dashboard](https://app.turnkey.com/)
2. Sign up or log in
3. Create a new organization
4. Copy your Organization ID from the dashboard
5. Add it to your `.env.local` file

### 3. Passkey Requirements

✅ **Works on:**
- `http://localhost:3000` (development)
- `https://yourdomain.com` (production)

❌ **Does NOT work on:**
- `http://192.168.x.x` (IP addresses)
- `http://yourdomain.com` (non-HTTPS)

### 4. Test Your Setup

1. Start your dev server: `npm start`
2. Navigate to the Portfolio page
3. Try the "Create passkey" option
4. Check browser console for any errors

### 5. Common Issues

**"Invalid public key" error:**
- You don't need API keys for passkey auth, only organization ID

**"Operation timed out" error:**
- Make sure you're on localhost or HTTPS
- Check that your browser supports passkeys

**"Could not establish connection" error:**
- Verify your organization ID is correct
- Check network connectivity

### 6. Debug Info

The app shows debug information including:
- Current protocol (http/https)
- Hostname
- Passkey support status

This helps diagnose environment issues.

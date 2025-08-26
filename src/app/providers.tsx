import React from 'react';
import { TurnkeyProvider } from '@turnkey/sdk-react';
import '@turnkey/sdk-react/styles'; // required to render auth component styles properly

const config = {
  apiBaseUrl: "https://api.turnkey.com",
  defaultOrganizationId: process.env.REACT_APP_TURNKEY_ORG_ID || '',
  rpId: window.location.hostname,        // ✅ Needed for WebAuthn/passkeys
  // Modern authentication configuration for version 5.x+
  enablePasskey: true,
  // Note: iframeUrl is deprecated in favor of IndexedDB-based authentication
};

console.log('Turnkey config:', config);

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <TurnkeyProvider config={config}>
      {children}
    </TurnkeyProvider>
  );
};

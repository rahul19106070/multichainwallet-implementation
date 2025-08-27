import React from 'react';
import { TurnkeyProvider } from '@turnkey/sdk-react';
import '@turnkey/sdk-react/styles'; // required to render auth component styles properly

const config = {
  apiBaseUrl: process.env.REACT_APP_TURNKEY_BASE_URL || "https://api.turnkey.com",
  defaultOrganizationId: process.env.REACT_APP_TURNKEY_ORGANIZATION_ID || '',
  rpId: process.env.REACT_APP_TURNKEY_RP_ID || window.location.hostname,
  // Modern authentication configuration for version 5.x+
  enablePasskey: true,
  iframeUrl: "https://auth.turnkey.com",
};

console.log('Turnkey config:', config);

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <TurnkeyProvider config={config}>
      {children}
    </TurnkeyProvider>
  );
};

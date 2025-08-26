import React from 'react';
import { Auth } from '@turnkey/sdk-react';

const CustodialWalletManager = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Log in or sign up</h3>
          <Auth
            authConfig={{
              emailEnabled: true,
              passkeyEnabled: true,
              phoneEnabled: false,
              googleEnabled: true,
              appleEnabled: false,
              facebookEnabled: false,
              socialLinking: true,
              sessionLengthSeconds: 3600,
            }}
            configOrder={["socials", "email", "passkey"]}
            onAuthSuccess={(session) => {
              console.log('Auth successful:', session);
            }}
            onError={(error) => {
              console.error('Auth error:', error);
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CustodialWalletManager;
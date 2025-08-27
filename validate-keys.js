#!/usr/bin/env node

// Validation script for Turnkey API keys
// Run with: node validate-keys.js

require('dotenv').config({ path: '.env.local' });

console.log('🔧 Turnkey Configuration Validator\n');

// Check environment variables
const config = {
  apiUrl: process.env.REACT_APP_TURNKEY_API_URL,
  orgId: process.env.REACT_APP_TURNKEY_ORG_ID,
  publicKey: process.env.REACT_APP_TURNKEY_API_PUBLIC_KEY,
  privateKey: process.env.REACT_APP_TURNKEY_API_PRIVATE_KEY,
};

console.log('Environment Variables:');
console.log('✅ API URL:', config.apiUrl || '❌ Missing');
console.log('✅ Org ID:', config.orgId ? '✅ Set' : '❌ Missing');
console.log('✅ Public Key:', config.publicKey ? '✅ Set' : '❌ Missing');
console.log('✅ Private Key:', config.privateKey ? '✅ Set' : '❌ Missing');

// Validate organization ID format
if (config.orgId) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (uuidRegex.test(config.orgId)) {
    console.log('✅ Organization ID format: Valid UUID');
  } else {
    console.log('❌ Organization ID format: Invalid (should be UUID format)');
  }
}

// Validate public key format (if provided)
if (config.publicKey) {
  try {
    // Check if it's a valid hex string
    if (/^[0-9a-fA-F]+$/.test(config.publicKey)) {
      console.log('✅ Public Key format: Valid hex string');
      
      // Check length (compressed public key should be 66 chars, uncompressed 130)
      if (config.publicKey.length === 66) {
        console.log('✅ Public Key length: Valid compressed key (66 chars)');
      } else if (config.publicKey.length === 130) {
        console.log('✅ Public Key length: Valid uncompressed key (130 chars)');
      } else {
        console.log(`❌ Public Key length: Invalid (${config.publicKey.length} chars, should be 66 or 130)`);
      }
    } else {
      console.log('❌ Public Key format: Invalid (not hex)');
    }
  } catch (error) {
    console.log('❌ Public Key validation failed:', error.message);
  }
}

console.log('\n🎯 Next Steps:');
if (!config.orgId) {
  console.log('1. Get your Organization ID from https://app.turnkey.com/');
  console.log('2. Add it to .env.local as REACT_APP_TURNKEY_ORG_ID');
}

if (!config.publicKey) {
  console.log('3. API keys are optional for basic passkey auth');
  console.log('4. Get them from Turnkey dashboard if you need programmatic access');
}

console.log('5. Restart your dev server after adding env vars');
console.log('6. Try passkey signup first (most reliable)');


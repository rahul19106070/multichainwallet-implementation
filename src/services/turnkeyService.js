import { TurnkeyBrowserClient, TurnkeyIndexedDbClient, ApiKeyStamper } from "@turnkey/sdk-browser";

// Turnkey configuration based on official SDK documentation
const TURNKEY_CONFIG = {
  apiBaseUrl: "https://api.turnkey.com", // Fixed base URL as per documentation
  organizationId: process.env.REACT_APP_TURNKEY_ORG_ID || "",
  apiPublicKey: process.env.REACT_APP_TURNKEY_API_PUBLIC_KEY || "",
  apiPrivateKey: process.env.REACT_APP_TURNKEY_API_PRIVATE_KEY || "",
};

// Debug logging
console.log("Turnkey Configuration Debug:", {
  apiBaseUrl: TURNKEY_CONFIG.apiBaseUrl,
  organizationId: TURNKEY_CONFIG.organizationId ? "SET" : "NOT SET",
  apiPublicKey: TURNKEY_CONFIG.apiPublicKey ? "SET" : "NOT SET",
  apiPrivateKey: TURNKEY_CONFIG.apiPrivateKey ? "SET" : "NOT SET",
});

// Initialize Turnkey clients
let turnkeyBrowserClient = null;
let turnkeyIndexedDbClient = null;

/**
 * Initialize Turnkey browser client with API key authentication
 */
export const initializeTurnkeyBrowser = () => {
  if (!turnkeyBrowserClient) {
    const stamper = new ApiKeyStamper({
      apiPublicKey: TURNKEY_CONFIG.apiPublicKey,
      apiPrivateKey: TURNKEY_CONFIG.apiPrivateKey,
    });

    // Use the configuration format from the official documentation
    turnkeyBrowserClient = new TurnkeyBrowserClient({
      baseUrl: TURNKEY_CONFIG.apiBaseUrl,
      stamper,
    });

    // Fix for Turnkey SDK bug: manually set baseUrl if it's undefined
    if (!turnkeyBrowserClient.baseUrl && TURNKEY_CONFIG.apiBaseUrl) {
      turnkeyBrowserClient.baseUrl = TURNKEY_CONFIG.apiBaseUrl;
    }
  }
  return turnkeyBrowserClient;
};

/**
 * Initialize Turnkey IndexedDB client
 */
export const initializeTurnkeyIndexedDb = () => {
  if (!turnkeyIndexedDbClient) {
    turnkeyIndexedDbClient = new TurnkeyIndexedDbClient();
  }
  return turnkeyIndexedDbClient;
};

/**
 * Get Turnkey browser client
 */
export const getTurnkeyBrowserClient = () => {
  if (!turnkeyBrowserClient) {
    initializeTurnkeyBrowser();
  }
  return turnkeyBrowserClient;
};

/**
 * Get Turnkey IndexedDB client
 */
export const getTurnkeyIndexedDbClient = () => {
  if (!turnkeyIndexedDbClient) {
    initializeTurnkeyIndexedDb();
  }
  return turnkeyIndexedDbClient;
};

/**
 * Check if Turnkey is configured
 */
export const isTurnkeyConfigured = () => {
  return !!(
    TURNKEY_CONFIG.organizationId &&
    TURNKEY_CONFIG.apiPublicKey &&
    TURNKEY_CONFIG.apiPrivateKey
  );
};

/**
 * Get Turnkey configuration
 */
export const getTurnkeyConfig = () => {
  return TURNKEY_CONFIG;
};

/**
 * Get user session - Updated to use correct API
 */
export const getUserSession = async () => {
  try {
    const client = getTurnkeyBrowserClient();
    
    // Ensure baseUrl is set (fix for SDK bug)
    if (!client.baseUrl && TURNKEY_CONFIG.apiBaseUrl) {
      client.baseUrl = TURNKEY_CONFIG.apiBaseUrl;
    }
    
    // Check if we have a valid session by trying to get organization info
    const organization = await client.getOrganization({
      organizationId: TURNKEY_CONFIG.organizationId,
    });
    
    return {
      isAuthenticated: true,
      organization: organization,
      organizationId: TURNKEY_CONFIG.organizationId,
    };
  } catch (error) {
    console.error("Error getting user session:", error);
    return {
      isAuthenticated: false,
      error: error.message,
    };
  }
};

/**
 * Get user wallets - Updated to use correct API
 */
export const getUserWallets = async () => {
  try {
    const client = getTurnkeyBrowserClient();
    
    // Ensure baseUrl is set (fix for SDK bug)
    if (!client.baseUrl && TURNKEY_CONFIG.apiBaseUrl) {
      client.baseUrl = TURNKEY_CONFIG.apiBaseUrl;
    }
    
    const wallets = await client.getWallets({
      organizationId: TURNKEY_CONFIG.organizationId,
    });
    return wallets;
  } catch (error) {
    console.error("Error getting user wallets:", error);
    throw new Error(`Failed to get wallets: ${error.message}`);
  }
};

/**
 * Get wallet accounts - Updated to use correct API
 */
export const getWalletAccounts = async (walletId) => {
  try {
    const client = getTurnkeyBrowserClient();
    
    // Ensure baseUrl is set (fix for SDK bug)
    if (!client.baseUrl && TURNKEY_CONFIG.apiBaseUrl) {
      client.baseUrl = TURNKEY_CONFIG.apiBaseUrl;
    }
    
    const accounts = await client.getWalletAccounts({
      organizationId: TURNKEY_CONFIG.organizationId,
      walletId: walletId,
    });
    return accounts;
  } catch (error) {
    console.error("Error getting wallet accounts:", error);
    throw new Error(`Failed to get wallet accounts: ${error.message}`);
  }
};

/**
 * Sign raw payload - Updated to use correct API
 */
export const signRawPayload = async (payload, signWith, encoding = "PAYLOAD_ENCODING_TEXT_UTF8", hashFunction = "HASH_FUNCTION_KECCAK256") => {
  try {
    const client = getTurnkeyBrowserClient();
    
    // Ensure baseUrl is set (fix for SDK bug)
    if (!client.baseUrl && TURNKEY_CONFIG.apiBaseUrl) {
      client.baseUrl = TURNKEY_CONFIG.apiBaseUrl;
    }
    
    const signature = await client.signRawPayload({
      organizationId: TURNKEY_CONFIG.organizationId,
      payload,
      signWith,
      encoding,
      hashFunction,
    });
    return signature;
  } catch (error) {
    console.error("Error signing payload:", error);
    throw new Error(`Failed to sign payload: ${error.message}`);
  }
};

/**
 * Logout user - Updated to use correct API
 */
export const logoutUser = async () => {
  try {
    // Clear any stored session data
    const indexedDbClient = getTurnkeyIndexedDbClient();
    if (indexedDbClient && typeof indexedDbClient.clear === 'function') {
      await indexedDbClient.clear();
    }
    return true;
  } catch (error) {
    console.error("Error logging out:", error);
    throw new Error(`Failed to logout: ${error.message}`);
  }
};

/**
 * Get supported curves and their chains
 */
export const getSupportedCurves = () => {
  return [
    {
      id: "secp256k1",
      name: "secp256k1",
      description: "EVM Chains (Ethereum, Base, BSC, etc.)",
      icon: "🔗",
      color: "#627EEA",
      chains: [
        { id: "ethereum", name: "Ethereum", icon: "💎", color: "#627EEA" },
        { id: "base", name: "Base", icon: "🅱️", color: "#0052FF" },
        { id: "bsc", name: "BSC", icon: "🔶", color: "#F3BA2F" },
        { id: "polygon", name: "Polygon", icon: "🟣", color: "#8247E5" },
        { id: "arbitrum", name: "Arbitrum", icon: "🔵", color: "#28A0F0" },
        { id: "avalanche", name: "Avalanche", icon: "❄️", color: "#E84142" },
        { id: "optimism", name: "Optimism", icon: "⚡", color: "#FF0420" },
      ],
    },
    {
      id: "ed25519",
      name: "ed25519",
      description: "Solana, Sui, Aptos, and other ed25519 chains",
      icon: "⚡",
      color: "#14F195",
      chains: [
        { id: "solana", name: "Solana", icon: "☀️", color: "#14F195" },
        { id: "sui", name: "Sui", icon: "🔵", color: "#6FBEE6" },
        { id: "aptos", name: "Aptos", icon: "🟢", color: "#00D4AA" },
      ],
    },
  ];
};

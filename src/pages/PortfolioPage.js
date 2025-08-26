// pages/PortfolioPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import WalletManager from "../components/portfolio/WalletManager";
import NetWorthCard from "../components/portfolio/NetWorthCard";
import ChainSelector from "../components/portfolio/ChainSelector";
import TokenHoldings from "../components/portfolio/TokenHoldings";
import CustodialWalletManager from "../components/portfolio/CustodialWalletManager";

const API_KEY = process.env.REACT_APP_MORALIS_API_KEY;

// Supported EVM chains
const SUPPORTED_CHAINS = [
  { id: "eth", name: "Ethereum", icon: "💎", color: "#627EEA" },
  { id: "bsc", name: "BSC", icon: "🔶", color: "#F3BA2F" },
  { id: "polygon", name: "Polygon", icon: "🟣", color: "#8247E5" },
  { id: "arbitrum", name: "Arbitrum", icon: "🔵", color: "#28A0F0" },
  { id: "avalanche", name: "Avalanche", icon: "❄️", color: "#E84142" },
  { id: "optimism", name: "Optimism", icon: "⚡", color: "#FF0420" },
  { id: "base", name: "Base", icon: "🅱️", color: "#0052FF" },
  { id: "fantom", name: "Fantom", icon: "👻", color: "#1969FF" },
  { id: "linea", name: "Linea", icon: "🔗", color: "#000000" },
  { id: "pulse", name: "Pulse", icon: "💡", color: "#000000" },
  { id: "ronin", name: "Ronin", icon: "🔥", color: "#000000" },
];

const PortfolioPage = () => {
  const navigate = useNavigate();
  const [wallets, setWallets] = useState([]);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [netWorth, setNetWorth] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [selectedChain, setSelectedChain] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("portfolio"); // "portfolio" or "custodial"

  // Load wallets from localStorage on initial render
  useEffect(() => {
    try {
      const savedWallets = localStorage.getItem("portfolioWallets");
      if (savedWallets) {
        const parsedWallets = JSON.parse(savedWallets);
        setWallets(parsedWallets);

        // Select the first wallet by default if available
        if (parsedWallets.length > 0 && !selectedWallet) {
          setSelectedWallet(parsedWallets[0]);
        }
      }
    } catch (err) {
      console.error("Error parsing saved wallets:", err);
    }
  }, []);

  // Save wallets to localStorage whenever they change
  useEffect(() => {
    if (wallets.length > 0) {
      localStorage.setItem("portfolioWallets", JSON.stringify(wallets));
    }
  }, [wallets]);

  // Fetch net worth data when selected wallet changes
  useEffect(() => {
    if (selectedWallet) {
      fetchNetWorth(selectedWallet.address);
    }
  }, [selectedWallet]);

  // Fetch tokens when selected wallet or chain changes
  useEffect(() => {
    if (selectedWallet) {
      if (selectedChain === "all") {
        // If "all" is selected, get tokens from the chain with highest value
        if (netWorth && netWorth.chains && netWorth.chains.length > 0) {
          // Sort chains by networth
          const sortedChains = [...netWorth.chains].sort(
            (a, b) => parseFloat(b.networth_usd) - parseFloat(a.networth_usd)
          );

          // Fetch tokens from the chain with highest value
          fetchTokens(selectedWallet.address, sortedChains[0].chain);
        }
      } else {
        // Fetch tokens for the selected chain
        fetchTokens(selectedWallet.address, selectedChain);
      }
    }
  }, [selectedWallet, selectedChain, netWorth]);

  const fetchNetWorth = async (address) => {
    setLoading(true);
    setError(null);

    try {
      // Construct query parameters for all supported chains
      const chainParams = SUPPORTED_CHAINS.map(
        (chain, index) => `chains[${index}]=${chain.id}`
      ).join("&");

      const response = await fetch(
        `https://deep-index.moralis.io/api/v2.2/${address}?${chainParams}`,
        {
          headers: {
            "X-API-Key": API_KEY,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setNetWorth(data);
    } catch (err) {
      console.error("Error fetching net worth:", err);
      setError("Failed to fetch net worth data");
    } finally {
      setLoading(false);
    }
  };

  const fetchTokens = async (address, chain) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://deep-index.moralis.io/api/v2.2/${address}/erc20?chain=${chain}`,
        {
          headers: {
            "X-API-Key": API_KEY,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setTokens(data);
    } catch (err) {
      console.error("Error fetching tokens:", err);
      setError("Failed to fetch token data");
    } finally {
      setLoading(false);
    }
  };

  const handleWalletSelect = (wallet) => {
    setSelectedWallet(wallet);
  };

  const handleChainSelect = (chain) => {
    setSelectedChain(chain);
  };

  const handleAddWallet = (newWallet) => {
    setWallets((prev) => [...prev, newWallet]);
    setSelectedWallet(newWallet);
  };

  const handleRemoveWallet = (walletToRemove) => {
    setWallets((prev) => prev.filter((w) => w.address !== walletToRemove.address));
    if (selectedWallet && selectedWallet.address === walletToRemove.address) {
      setSelectedWallet(wallets.length > 1 ? wallets[0] : null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-400 mb-2">Portfolio</h1>
          <p className="text-gray-400">Manage your wallets and view your assets</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-6 bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("portfolio")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === "portfolio"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Portfolio
          </button>
          <button
            onClick={() => setActiveTab("custodial")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === "custodial"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Custodial Wallet
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "portfolio" && (
          <div className="space-y-6">
            {/* Wallet Manager */}
            <WalletManager
              wallets={wallets}
              selectedWallet={selectedWallet}
              onWalletSelect={handleWalletSelect}
              onAddWallet={handleAddWallet}
              onRemoveWallet={handleRemoveWallet}
            />

            {/* Net Worth Card */}
            {selectedWallet && (
              <NetWorthCard
                wallet={selectedWallet}
                netWorth={netWorth}
                loading={loading}
                error={error}
              />
            )}

            {/* Chain Selector */}
            {selectedWallet && netWorth && (
              <ChainSelector
                chains={netWorth.chains || []}
                selectedChain={selectedChain}
                onChainSelect={handleChainSelect}
              />
            )}

            {/* Token Holdings */}
            {selectedWallet && (
              <TokenHoldings
                wallet={selectedWallet}
                tokens={tokens}
                selectedChain={selectedChain}
                loading={loading}
                error={error}
              />
            )}
          </div>
        )}

        {activeTab === "custodial" && (
          <CustodialWalletManager />
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;

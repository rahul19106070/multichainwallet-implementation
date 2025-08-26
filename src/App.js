import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProviders } from "./app/providers.tsx";
import MainLayout from "./components/layout/MainLayout";
import TrendingPage from "./pages/TrendingPage";
import TokenPage from "./pages/TokenPage";
import SearchModal from "./components/modals/SearchModal";
import PortfolioPage from "./pages/PortfolioPage";
import PumpFunPage from "./pages/PumpFunPage";

const App = () => {
  const [isSearchModalOpen, setSearchModalOpen] = useState(false);

  return (
    <AppProviders>
      <Router>
        <div className="bg-gray-900 text-white min-h-screen">
          <MainLayout openSearchModal={() => setSearchModalOpen(true)}>
            <Routes>
              <Route path="/" element={<TrendingPage />} />
              <Route path="/:chainId" element={<TrendingPage />} />
              <Route path="/:chainId/:tokenAddress" element={<TokenPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/pumpfun" element={<PumpFunPage />} />
            </Routes>
          </MainLayout>

          <SearchModal
            isOpen={isSearchModalOpen}
            onClose={() => setSearchModalOpen(false)}
          />
        </div>
      </Router>
    </AppProviders>
  );
};

export default App;

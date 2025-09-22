import React, { useState } from 'react';
import { TrendingUp, Github, ExternalLink } from 'lucide-react';
import ErrorBoundary from './components/ErrorBoundary';
import HighlightsSection from './components/HighlightsSection';
import CoinsList from './components/CoinsList';
import CoinModal from './components/CoinModal';

function App() {
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCoinClick = (coin) => {
    setSelectedCoin(coin);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCoin(null);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-100 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">CryptoTracker</h1>
                  <p className="text-sm text-gray-600">Live Market Dashboard</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href="https://github.com/yourusername/crypto-dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  title="View on GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.coingecko.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <span>Powered by CoinGecko</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          {/* Highlights Section */}
          <section>
            <HighlightsSection onCoinClick={handleCoinClick} />
          </section>

          {/* All Coins Section */}
          <section>
            <CoinsList onCoinClick={handleCoinClick} />
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-gray-600">
                Built with React and Tailwind CSS. Data provided by{' '}
                <a
                  href="https://www.coingecko.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  CoinGecko API
                </a>
              </p>
            </div>
          </div>
        </footer>

        {/* Coin Detail Modal */}
        <CoinModal
          coin={selectedCoin}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import { X, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react';
import { coinGeckoAPI } from '../services/coinGeckoAPI';
import { formatPrice, formatPercentage, formatMarketCap, getChangeColor } from '../utils/formatters';

const CoinModal = ({ coin, isOpen, onClose }) => {
  const [coinDetails, setCoinDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && coin) {
      fetchCoinDetails();
    }
  }, [isOpen, coin]);

  const fetchCoinDetails = async () => {
    if (!coin?.id) return;
    
    setLoading(true);
    try {
      const details = await coinGeckoAPI.getCoinDetails(coin.id);
      setCoinDetails(details);
    } catch (error) {
      console.error('Failed to fetch coin details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !coin) return null;

  const change24h = coin.price_change_percentage_24h || 0;
  const isPositive = change24h >= 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center space-x-4">
            {coin.image && (
              <img
                src={coin.image}
                alt={coin.name}
                className="w-12 h-12 rounded-full"
              />
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{coin.name}</h2>
              <p className="text-gray-500 uppercase text-sm">{coin.symbol}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Price Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {formatPrice(coin.current_price)}
                </div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  {formatPercentage(change24h)} (24h)
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">Market Cap</div>
                  <div className="text-lg font-semibold text-gray-900">
                    {formatMarketCap(coin.market_cap)}
                  </div>
                  <div className="text-sm text-gray-500">
                    Rank #{coin.market_cap_rank}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">24h Volume</div>
                  <div className="text-lg font-semibold text-gray-900">
                    {formatMarketCap(coin.total_volume)}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">24h High</div>
                  <div className="text-lg font-semibold text-gray-900">
                    {formatPrice(coin.high_24h)}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-1">24h Low</div>
                  <div className="text-lg font-semibold text-gray-900">
                    {formatPrice(coin.low_24h)}
                  </div>
                </div>
              </div>

              {/* Description */}
              {coinDetails?.description?.en && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">About {coin.name}</h3>
                  <div 
                    className="text-gray-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ 
                      __html: coinDetails.description.en.split('.')[0] + '.' 
                    }}
                  />
                </div>
              )}

              {/* Links */}
              {coinDetails?.links && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Links</h3>
                  <div className="flex flex-wrap gap-2">
                    {coinDetails.links.homepage?.[0] && (
                      <a
                        href={coinDetails.links.homepage[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm"
                      >
                        Website
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    )}
                    {coinDetails.links.blockchain_site?.[0] && (
                      <a
                        href={coinDetails.links.blockchain_site[0]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                      >
                        Explorer
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinModal;
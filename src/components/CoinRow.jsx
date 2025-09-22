import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatPrice, formatPercentage, formatMarketCap, formatVolume, getChangeColor, getChangeBgColor } from '../utils/formatters';

const CoinRow = ({ coin, onClick }) => {
  const change24h = coin.price_change_percentage_24h || 0;
  const isPositive = change24h >= 0;

  return (
    <div
      onClick={() => onClick(coin)}
      className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer group"
    >
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
          {/* Rank & Name */}
          <div className="col-span-2 md:col-span-2 flex items-center space-x-3">
            <div className="w-8 h-8 text-sm font-medium text-gray-500 flex items-center justify-center bg-gray-100 rounded-full">
              #{coin.market_cap_rank || 'N/A'}
            </div>
            <div className="flex items-center space-x-3 min-w-0">
              {coin.image && (
                <img
                  src={coin.image}
                  alt={coin.name}
                  className="w-8 h-8 rounded-full"
                  loading="lazy"
                />
              )}
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                  {coin.name}
                </h3>
                <p className="text-sm text-gray-500 uppercase">
                  {coin.symbol}
                </p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="text-right md:text-left">
            <div className="font-semibold text-gray-900">
              {formatPrice(coin.current_price)}
            </div>
          </div>

          {/* 24h Change */}
          <div className="text-right md:text-left">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getChangeBgColor(change24h)}`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 mr-1" />
              )}
              {formatPercentage(change24h)}
            </div>
          </div>

          {/* Market Cap */}
          <div className="text-right md:text-left hidden md:block">
            <div className="font-medium text-gray-900">
              {formatMarketCap(coin.market_cap)}
            </div>
          </div>

          {/* Volume */}
          <div className="text-right md:text-left hidden md:block">
            <div className="font-medium text-gray-900">
              {formatVolume(coin.total_volume)}
            </div>
          </div>
        </div>

        {/* Mobile additional info */}
        <div className="md:hidden mt-3 pt-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Market Cap</span>
              <div className="font-medium text-gray-900">
                {formatMarketCap(coin.market_cap)}
              </div>
            </div>
            <div>
              <span className="text-gray-500">Volume</span>
              <div className="font-medium text-gray-900">
                {formatVolume(coin.total_volume)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinRow;
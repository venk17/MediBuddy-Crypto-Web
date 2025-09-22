import React from 'react';
import { TrendingUp, TrendingDown, Volume2, Zap, RefreshCcw, AlertCircle } from 'lucide-react';
import { useTrendingData } from '../hooks/useTrendingData';
import { formatPrice, formatPercentage, getChangeColor } from '../utils/formatters';
import { HighlightsSkeleton } from './LoadingSkeleton';

const HighlightCard = ({ title, icon: Icon, data, onCoinClick, type }) => {
  const renderCoinItem = (coin, index) => {
    let displayData = {};
    
    if (type === 'trending') {
      displayData = {
        id: coin.item?.id || coin.id,
        name: coin.item?.name || coin.name,
        symbol: coin.item?.symbol || coin.symbol,
        image: coin.item?.large || coin.item?.thumb || coin.image,
        price: coin.current_price,
        change: coin.price_change_percentage_24h
      };
    } else {
      displayData = {
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image,
        price: coin.current_price,
        change: coin.price_change_percentage_24h
      };
    }

    return (
      <div
        key={displayData.id || index}
        onClick={() => onCoinClick(coin.item || coin)}
        className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <span className="text-xs text-gray-400 w-4">#{index + 1}</span>
          {displayData.image && (
            <img
              src={displayData.image}
              alt={displayData.name}
              className="w-6 h-6 rounded-full flex-shrink-0"
              loading="lazy"
            />
          )}
          <div className="min-w-0">
            <div className="font-medium text-sm text-gray-900 truncate">
              {displayData.name}
            </div>
            <div className="text-xs text-gray-500 uppercase">
              {displayData.symbol}
            </div>
          </div>
        </div>
        <div className="text-right">
          {displayData.price && (
            <div className="text-sm font-medium text-gray-900">
              {formatPrice(displayData.price)}
            </div>
          )}
          {displayData.change !== null && displayData.change !== undefined && (
            <div className={`text-xs ${getChangeColor(displayData.change)}`}>
              {formatPercentage(displayData.change)}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-2 mb-4">
        <div className="p-2 bg-blue-50 rounded-lg">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-2">
        {data && data.length > 0 ? (
          data.slice(0, 5).map((coin, index) => renderCoinItem(coin, index))
        ) : (
          <div className="text-center py-4 text-gray-500 text-sm">
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

const HighlightsSection = ({ onCoinClick }) => {
  const { trending, loading, error, refresh } = useTrendingData();

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load highlights</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={refresh}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Try Again
        </button>
      </div>
    );
  }

  if (loading) {
    return <HighlightsSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Market Highlights</h2>
          <p className="text-gray-600">Top performers and trending coins</p>
        </div>
        <button
          onClick={refresh}
          className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          title="Refresh highlights"
        >
          <RefreshCcw className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <HighlightCard
          title="Top Gainers"
          icon={TrendingUp}
          data={trending.gainers}
          onCoinClick={onCoinClick}
          type="gainers"
        />
        <HighlightCard
          title="Top Losers"
          icon={TrendingDown}
          data={trending.losers}
          onCoinClick={onCoinClick}
          type="losers"
        />
        <HighlightCard
          title="Highest Volume"
          icon={Volume2}
          data={trending.highVolume}
          onCoinClick={onCoinClick}
          type="volume"
        />
        <HighlightCard
          title="Trending"
          icon={Zap}
          data={trending.coins}
          onCoinClick={onCoinClick}
          type="trending"
        />
      </div>
    </div>
  );
};

export default HighlightsSection;
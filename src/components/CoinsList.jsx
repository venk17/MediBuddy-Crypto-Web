import React, { useEffect, useRef, useCallback } from 'react';
import { RefreshCcw, AlertCircle } from 'lucide-react';
import { useCoinsData } from '../hooks/useCoinsData';
import SearchBar from './SearchBar';
import SortControls from './SortControls';
import CoinRow from './CoinRow';
import { LoadingSkeleton } from './LoadingSkeleton';

const CoinsList = ({ onCoinClick }) => {
  const {
    coins,
    loading,
    error,
    hasMore,
    loadMore,
    handleSearch,
    handleSort,
    sortConfig,
    searchQuery,
    refresh
  } = useCoinsData();

  const observer = useRef();
  const lastCoinElementRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore, loadMore]);

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load data</h3>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">All Cryptocurrencies</h2>
          <p className="text-gray-600">Track market performance across all coins</p>
        </div>
        <div className="flex items-center space-x-4">
          <SearchBar 
            searchQuery={searchQuery}
            onSearchChange={handleSearch}
          />
          <button
            onClick={refresh}
            className="p-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            title="Refresh data"
          >
            <RefreshCcw className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Sort Controls */}
      <SortControls 
        sortConfig={sortConfig}
        onSort={handleSort}
      />

      {/* Table Headers (Desktop) */}
      <div className="hidden md:block bg-gray-50 rounded-xl">
        <div className="grid grid-cols-6 gap-4 px-4 py-3 text-sm font-medium text-gray-500">
          <div className="col-span-2">Cryptocurrency</div>
          <div>Price</div>
          <div>24h Change</div>
          <div>Market Cap</div>
          <div>Volume</div>
        </div>
      </div>

      {/* Coins List */}
      <div className="space-y-2">
        {loading && coins.length === 0 ? (
          <LoadingSkeleton count={10} />
        ) : coins.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-gray-400 mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">💰</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No coins found</h3>
            <p className="text-gray-600">
              {searchQuery ? `No results for "${searchQuery}"` : 'No cryptocurrency data available'}
            </p>
          </div>
        ) : (
          coins.map((coin, index) => {
            if (coins.length === index + 1) {
              return (
                <div key={coin.id} ref={lastCoinElementRef}>
                  <CoinRow coin={coin} onClick={onCoinClick} />
                </div>
              );
            } else {
              return (
                <CoinRow 
                  key={coin.id} 
                  coin={coin} 
                  onClick={onCoinClick} 
                />
              );
            }
          })
        )}
      </div>

      {/* Loading More */}
      {loading && coins.length > 0 && (
        <div className="text-center py-4">
          <div className="inline-flex items-center px-4 py-2 text-sm text-gray-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
            Loading more coins...
          </div>
        </div>
      )}

      {/* No More Data */}
      {!loading && !hasMore && coins.length > 0 && (
        <div className="text-center py-4 text-sm text-gray-500">
          You've reached the end of the list
        </div>
      )}
    </div>
  );
};

export default CoinsList;
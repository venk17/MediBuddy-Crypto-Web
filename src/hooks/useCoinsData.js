import { useState, useEffect, useCallback, useRef } from 'react';
import { coinGeckoAPI } from '../services/coinGeckoAPI';

export const useCoinsData = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'market_cap_rank',
    direction: 'asc'
  });

  const searchTimeoutRef = useRef(null);
  const isInitialLoad = useRef(true);

  const fetchCoins = useCallback(async (pageNum = 1, isNewSearch = false) => {
    try {
      if (pageNum === 1 || isNewSearch) {
        setLoading(true);
        setError(null);
      }

      const params = {
        page: pageNum,
        per_page: 50,
        order: `${sortConfig.key}_${sortConfig.direction}`
      };

      const data = await coinGeckoAPI.getCoinsMarket(params);
      
      if (pageNum === 1 || isNewSearch) {
        setCoins(data);
      } else {
        setCoins(prev => [...prev, ...data]);
      }
      
      setHasMore(data.length === 50);
      setPage(pageNum);
    } catch (err) {
      console.error('Failed to fetch coins:', err);
      setError(err.message || 'Failed to fetch cryptocurrency data');
      if (pageNum === 1) {
        setCoins([]);
      }
    } finally {
      setLoading(false);
      isInitialLoad.current = false;
    }
  }, [sortConfig]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchCoins(page + 1);
    }
  }, [loading, hasMore, page, fetchCoins]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      setPage(1);
      fetchCoins(1, true);
    }, 300);
  }, [fetchCoins]);

  const handleSort = useCallback((key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  const refresh = useCallback(() => {
    coinGeckoAPI.clearCache();
    setPage(1);
    fetchCoins(1, true);
  }, [fetchCoins]);

  // Filter coins based on search query
  const filteredCoins = coins.filter(coin => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    if (isInitialLoad.current) {
      fetchCoins(1, true);
    } else {
      setPage(1);
      fetchCoins(1, true);
    }
  }, [sortConfig]);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  return {
    coins: filteredCoins,
    loading,
    error,
    hasMore,
    loadMore,
    handleSearch,
    handleSort,
    sortConfig,
    searchQuery,
    refresh
  };
};
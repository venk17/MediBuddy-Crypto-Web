import { useState, useEffect, useCallback } from 'react';
import { coinGeckoAPI } from '../services/coinGeckoAPI';

export const useTrendingData = () => {
  const [trending, setTrending] = useState({
    coins: [],
    gainers: [],
    losers: [],
    highVolume: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTrendingData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch trending coins
      const trendingResponse = await coinGeckoAPI.getTrending();
      
      // Fetch market data for additional highlights
      const marketData = await coinGeckoAPI.getCoinsMarket({
        vs_currency: 'usd',
        order: 'volume_desc',
        per_page: 100,
        page: 1,
        price_change_percentage: '24h'
      });

      // Process data for different highlight categories
      const gainers = marketData
        .filter(coin => coin.price_change_percentage_24h > 0)
        .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
        .slice(0, 5);

      const losers = marketData
        .filter(coin => coin.price_change_percentage_24h < 0)
        .sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h)
        .slice(0, 5);

      const highVolume = marketData
        .sort((a, b) => b.total_volume - a.total_volume)
        .slice(0, 5);

      setTrending({
        coins: trendingResponse.coins || [],
        gainers,
        losers,
        highVolume
      });
    } catch (err) {
      console.error('Failed to fetch trending data:', err);
      setError(err.message || 'Failed to fetch trending data');
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    coinGeckoAPI.clearCache();
    fetchTrendingData();
  }, [fetchTrendingData]);

  useEffect(() => {
    fetchTrendingData();
    
    // Refresh trending data every 5 minutes
    const interval = setInterval(fetchTrendingData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [fetchTrendingData]);

  return {
    trending,
    loading,
    error,
    refresh
  };
};
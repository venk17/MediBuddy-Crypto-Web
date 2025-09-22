const API_BASE_URL = import.meta.env.VITE_COINGECKO_BASE_URL;
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

class CoinGeckoAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.apiKey = API_KEY;
    this.cache = new Map();
    this.cacheTimeout = 60000; // 1 minute cache
  }

  async request(endpoint, params = {}) {
    const cacheKey = `${endpoint}${JSON.stringify(params)}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }

    // ✅ Ensure no leading slash is messing up the baseURL
    const url = new URL(endpoint.replace(/^\//, ''), this.baseURL + '/');

    // Add API key to params if available
    if (this.apiKey) {
      params.x_cg_demo_api_key = this.apiKey;
    }

    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.append(key, params[key]);
      }
    });

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Cache the result
      this.cache.set(cacheKey, {
        data,
        timestamp: Date.now()
      });
      
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getCoinsMarket(params = {}) {
    const defaultParams = {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: 50,
      page: 1,
      sparkline: false,
      price_change_percentage: '24h'
    };
    
    return this.request('coins/markets', { ...defaultParams, ...params });
  }

  async getTrending() {
    return this.request('search/trending');
  }

  async getCoinDetails(id) {
    return this.request(`coins/${id}`, {
      localization: false,
      tickers: false,
      community_data: false,
      developer_data: false
    });
  }

  async searchCoins(query) {
    return this.request('search', { query });
  }

  clearCache() {
    this.cache.clear();
  }
}

export const coinGeckoAPI = new CoinGeckoAPI();

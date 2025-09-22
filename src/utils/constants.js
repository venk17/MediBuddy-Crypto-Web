export const SORT_OPTIONS = [
  { key: 'market_cap_rank', label: 'Rank' },
  { key: 'current_price', label: 'Price' },
  { key: 'price_change_percentage_24h', label: '24h Change' },
  { key: 'market_cap', label: 'Market Cap' },
  { key: 'total_volume', label: 'Volume' }
];

export const HIGHLIGHT_TYPES = {
  GAINERS: 'gainers',
  LOSERS: 'losers',
  TRENDING: 'trending',
  HIGH_VOLUME: 'highVolume'
};

export const ERROR_MESSAGES = {
  FETCH_FAILED: 'Failed to fetch cryptocurrency data. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  API_LIMIT: 'API rate limit exceeded. Please try again later.',
  GENERIC: 'Something went wrong. Please try again.'
};
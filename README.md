# CryptoTracker - Production-Ready Crypto Dashboard

A modern, responsive cryptocurrency dashboard built with React and Tailwind CSS. Features live market data from CoinGecko API with advanced search, sorting, and highlight sections.

## 🚀 Live Demo

[View Live Demo](https://medi-buddy-crypto-web-fq2t.vercel.app/)

## ✨ Features

### Core Functionality
- **Live Market Data**: Real-time cryptocurrency prices and market information
- **Advanced Search**: Search coins by name or symbol with debounced input
- **Multi-column Sorting**: Sort by price, market cap, volume, 24h change, and rank
- **Infinite Scroll**: Seamless pagination with automatic loading
- **Detailed Coin View**: Modal with comprehensive coin information and external links

### Highlights Section
- **Top Gainers**: Best performing coins in 24h
- **Top Losers**: Worst performing coins in 24h  
- **Highest Volume**: Most traded cryptocurrencies
- **Trending Coins**: Currently popular coins on CoinGecko

### User Experience
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Loading States**: Skeleton screens and loading indicators
- **Error Handling**: Comprehensive error boundaries and retry mechanisms
- **Performance**: Intelligent caching and request debouncing
- **Accessibility**: Keyboard navigation and focus management

## 🏗️ Architecture & Design Patterns

### Component Architecture
```
src/
├── components/           # Reusable UI components
│   ├── CoinsList.jsx    # Main coins list with infinite scroll
│   ├── CoinRow.jsx      # Individual coin display component
│   ├── CoinModal.jsx    # Detailed coin information modal
│   ├── HighlightsSection.jsx # Market highlights dashboard
│   ├── SearchBar.jsx    # Search input with debouncing
│   ├── SortControls.jsx # Sorting controls interface
│   ├── LoadingSkeleton.jsx # Loading state components
│   └── ErrorBoundary.jsx # Error handling wrapper
├── hooks/               # Custom React hooks
│   ├── useCoinsData.js  # Coins data fetching and state management
│   └── useTrendingData.js # Trending data management
├── services/            # External API integration
│   └── coinGeckoAPI.js  # CoinGecko API client with caching
└── utils/               # Utility functions and constants
    ├── formatters.js    # Price and percentage formatters
    └── constants.js     # Application constants
```

### Design Patterns Used

1. **Custom Hooks Pattern**: Separates data fetching logic from UI components
   - `useCoinsData`: Manages coins list, search, sorting, and pagination
   - `useTrendingData`: Handles highlights section data

2. **Service Layer Pattern**: Centralizes API communication
   - `CoinGeckoAPI` class with built-in caching and error handling
   - Singleton instance for consistent API interactions

3. **Component Composition**: Small, focused components that compose into larger features
   - Single responsibility principle applied throughout
   - Easy to test and maintain

4. **Observer Pattern**: Intersection Observer for infinite scroll
   - Performance-optimized loading of additional content

5. **Error Boundary Pattern**: Graceful error handling
   - Component-level error boundaries prevent app crashes
   - User-friendly error messages with retry options

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks and concurrent features
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Beautiful, consistent icon system
- **Vite**: Fast build tool and development server
- **CoinGecko API**: Reliable cryptocurrency market data

## 🚀 Getting Started

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/crypto-dashboard.git
   cd crypto-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your CoinGecko API key:
   ```env
   VITE_COINGECKO_API_KEY=your_api_key_here
   VITE_COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔑 API Configuration

### Getting a CoinGecko API Key

1. Visit [CoinGecko API Documentation](https://docs.coingecko.com/docs/setting-up-your-api-key)
2. Sign up for a free account
3. Generate your API key from the dashboard
4. Add it to your `.env` file

### Rate Limits
- Free tier: 10,000 requests/month
- Demo tier: 10 requests/minute
- The app implements intelligent caching to minimize API calls

## 📱 Features in Detail

### Search & Filtering
- Real-time search with 300ms debouncing
- Search by cryptocurrency name or symbol
- Client-side filtering for optimal performance

### Sorting Options
- **Rank**: Market capitalization ranking
- **Price**: Current USD price
- **24h Change**: Price change percentage
- **Market Cap**: Total market capitalization
- **Volume**: 24-hour trading volume

### Responsive Design
- **Mobile (<768px)**: Stacked layout with collapsible information
- **Tablet (768-1024px)**: Grid layout with essential columns
- **Desktop (>1024px)**: Full table view with all data points

### Performance Optimizations
- **Lazy Loading**: Images loaded on demand
- **Request Debouncing**: Search requests optimized
- **Intersection Observer**: Efficient infinite scroll
- **Component Memoization**: Prevents unnecessary re-renders
- **API Caching**: 1-minute cache for repeated requests

## 🔧 Configuration

### Environment Variables
```env
VITE_COINGECKO_API_KEY=your_api_key_here
VITE_COINGECKO_BASE_URL=https://api.coingecko.com/api/v3
```

### Customization Options
- Cache timeout duration in `coinGeckoAPI.js`
- Items per page in API requests
- Search debounce delay
- Refresh intervals for trending data

## 🚢 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Netlify
1. Build the project: `npm run build`
2. Deploy `dist` folder to Netlify
3. Configure environment variables
4. Set up continuous deployment

## 🧪 Testing Strategy

### Component Testing
```bash
npm run test
```

### Manual Testing Checklist
- [ ] Search functionality works across all devices
- [ ] Sorting updates data correctly
- [ ] Infinite scroll loads more content
- [ ] Modal opens and displays detailed information
- [ ] Error states display helpful messages
- [ ] Loading states provide good UX

## 🔮 Future Improvements

### Short Term
- [ ] Add price alerts functionality
- [ ] Implement favorites/watchlist
- [ ] Add chart visualizations
- [ ] Enhanced keyboard navigation

### Long Term
- [ ] Real-time WebSocket price updates
- [ ] Portfolio tracking features
- [ ] Advanced technical indicators
- [ ] Mobile app version
- [ ] Multi-language support

### Scalability Considerations
- [ ] State management with Redux/Zustand for larger apps
- [ ] Module federation for micro-frontend architecture
- [ ] Service worker for offline functionality
- [ ] Database integration for user preferences

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko](https://www.coingecko.com) for providing free cryptocurrency API
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [Lucide](https://lucide.dev) for the beautiful icon system
- [React](https://reactjs.org) team for the amazing library

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](https://github.com/yourusername/crypto-dashboard/issues) page
2. Create a new issue with detailed description
3. Contact: your.email@example.com

---

Made with ❤️ for the crypto community

# CryptoTrack - Real-Time Cryptocurrency Price Tracker

## Overview

CryptoTrack is a modern cryptocurrency price tracking application that displays real-time price data for the top 50 cryptocurrencies by market cap. The application features a clean, data-forward interface with a distinctive two-tone design system, emphasizing clarity and information hierarchy. Users can search cryptocurrencies, filter by various criteria (all, favorites, top gainers/losers), and view detailed pricing information including 24-hour price changes, market cap, and trading volume.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing

**State Management:**
- TanStack Query (React Query) for server state management, data fetching, and caching
- Local React state (useState) for UI-specific state like favorites, search queries, and filter selections
- Context API for theme management (light/dark mode toggle)

**Design System:**
- Tailwind CSS with a custom configuration emphasizing sharp, rectangular designs (border-radius set to 0)
- shadcn/ui component library (New York variant) providing pre-built, accessible UI components
- Custom CSS variables for theming with support for light and dark modes
- Typography system using DM Sans/Inter fonts with tabular numerals for price displays

**Key Design Decisions:**
- Zero border radius (sharp corners) for a modern, distinctive aesthetic
- Two-tone color scheme providing visual interest through contrast rather than decoration
- Elevation system using subtle shadows and overlays (--elevate-1, --elevate-2)
- Responsive grid layout: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server
- TypeScript for type safety across the entire stack
- Custom Vite middleware integration for seamless development experience

**API Design:**
- RESTful API endpoint: `GET /api/crypto/prices`
- Proxy architecture: Backend fetches data from CoinGecko API and transforms it for frontend consumption
- Data transformation layer that normalizes CoinGecko responses into a consistent format

**Architecture Rationale:**
- Proxy pattern chosen to hide third-party API keys and provide a consistent interface
- Allows for future caching strategies and rate limiting without frontend changes
- Enables data transformation and enrichment before sending to client

### Data Storage Solutions

**Database Setup:**
- Drizzle ORM configured with PostgreSQL dialect
- Neon Database serverless PostgreSQL as the database provider
- Schema defines a users table with UUID primary keys, username, and password fields

**Current Usage:**
- Database infrastructure is provisioned but not actively used in the cryptocurrency tracking features
- Designed to support future authentication and user-specific features (saved favorites, custom watchlists)
- In-memory storage implementation (MemStorage) provided as development fallback

**Design Decision:**
- Database schema prepared for user authentication, but current implementation uses local state for favorites
- This allows the app to function without requiring user accounts while maintaining extensibility

### External Dependencies

**Third-Party APIs:**
- **CoinGecko API** (https://api.coingecko.com/api/v3/coins/markets)
  - Provides cryptocurrency market data for top 50 coins by market cap
  - Returns: current price, 24h price change percentage, market cap, trading volume, coin images
  - No API key currently required for the endpoints being used
  - Data refreshed every 30 seconds on the frontend

**UI Component Libraries:**
- **Radix UI Primitives** - Extensive collection of unstyled, accessible component primitives (accordions, dialogs, dropdowns, popovers, tooltips, etc.)
- **Lucide React** - Icon library providing consistent iconography throughout the application

**Utility Libraries:**
- **class-variance-authority (CVA)** - Type-safe component variant management
- **clsx & tailwind-merge** - Conditional className composition
- **date-fns** - Date manipulation and formatting
- **axios** - HTTP client for server-side API requests
- **zod** - Schema validation (used with drizzle-zod for type-safe database schemas)

**Development Tools:**
- **Replit-specific plugins** - Cartographer, dev banner, and runtime error modal for enhanced development experience
- **tsx** - TypeScript execution engine for running server code
- **esbuild** - JavaScript bundler for production builds

**Database & ORM:**
- **Drizzle Kit** - Database migration and schema management tool
- **@neondatabase/serverless** - Serverless PostgreSQL driver optimized for edge environments
- **connect-pg-simple** - PostgreSQL session store (configured but not actively used)

**Form Management:**
- **React Hook Form** ecosystem ready for future forms
- **@hookform/resolvers** - Integration with validation libraries like Zod
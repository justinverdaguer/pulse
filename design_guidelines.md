# Cryptocurrency Price Tracker - Design Guidelines

## Design Approach

**Reference-Based Hybrid**: Drawing inspiration from modern fintech apps (Coinbase, Stripe Dashboard) combined with sharp, card-focused layouts. The two-tone color scheme creates a distinctive visual identity that sets this apart from typical crypto trackers.

## Core Design Philosophy

Create a **sharp, data-forward interface** where information hierarchy is crystal clear through contrast, not decoration. The two-tone color system provides all the visual interest needed - avoid gradients, shadows, or superfluous effects. Every element should feel precise and intentional.

## Typography System

**Font Selection**: Use 'Inter' or 'DM Sans' from Google Fonts - geometric sans-serifs that align with the sharp, modern aesthetic.

**Type Scale**:
- Hero Numbers (Prices): text-5xl to text-6xl, font-bold, tabular-nums
- Crypto Names: text-xl, font-semibold
- Ticker Symbols: text-sm, font-medium, uppercase, letter-spacing-wide
- Percentage Changes: text-lg, font-semibold, tabular-nums
- Body/Labels: text-sm, font-medium
- Metadata: text-xs, tracking-wide, uppercase

**Critical**: Use `font-variant-numeric: tabular-nums` for all price displays to prevent layout shifts during updates.

## Layout Architecture

**Spacing System**: Use Tailwind units of 3, 4, 6, 8, and 12 for consistent rhythm (p-3, gap-6, mt-8, etc.)

**Grid Structure**:
- Desktop: 4-column grid (grid-cols-4) for crypto cards
- Tablet: 2-column grid (md:grid-cols-2)
- Mobile: Single column (grid-cols-1)
- Container: max-w-7xl with px-6 for comfortable breathing room

**Card Dimensions**: Each crypto card should be h-48 to h-56, providing ample space for logo, name, price, and stats without cramping.

## Component Library

### Navigation Header
- Fixed top navigation with backdrop-blur effect
- Logo/brand on left
- Search bar center (w-96, rounded-full for sharp contrast with rectangular cards)
- User profile/settings on right
- Height: h-16 with border-b

### Crypto Price Cards (Primary Component)
**Structure**:
- Sharp rectangular cards with rounded-lg corners
- Distinct border-2 using foreground color
- Internal padding: p-6
- Grid layout inside: grid grid-rows-[auto_1fr_auto]

**Content Hierarchy**:
- Top row: Crypto logo (h-10 w-10, rounded-full) + Ticker symbol
- Middle: Large price display (dominant visual weight)
- Bottom row: 24h change percentage + mini sparkline chart

**Price Change Indicators**:
- Positive changes: ↑ arrow prefix, green accent (maintain accessibility)
- Negative changes: ↓ arrow prefix, red accent
- Zero change: → neutral indicator

### Search & Filter Bar
- Full-width bar below header, background uses foreground color (inverted section)
- Search input: w-full max-w-2xl, rounded-full, with search icon
- Filter chips: inline-flex gap-2 (All, Favorites, Top Gainers, Top Losers)
- Pills style: rounded-full px-4 py-2

### Mini Sparkline Charts
Use Chart.js or lightweight charting library:
- Height: h-12
- Width: 100% of card width
- Line thickness: 2px
- No axes, no labels (pure data visualization)
- Area fill with low opacity for visual interest

### Favorites System
- Star icon in top-right of each card
- Toggle state: filled vs outline
- Favorites section at top of grid with visual distinction

### Loading States
- Skeleton loaders matching card structure
- Animated pulse effect
- Maintain grid structure during loading

## Interaction Patterns

**Card Interactions**:
- Hover: Subtle scale transform (scale-102) + lifted appearance with shadow-lg
- Active/Click: Opens detailed view modal or navigates to detail page
- No complex hover states - keep it minimal

**Real-time Updates**:
- Smooth number transitions using CSS transitions (transition-all duration-300)
- Flash effect on price change (brief highlight animation)
- Auto-refresh: Every 30 seconds with subtle pulse indicator

**Search/Filter**:
- Instant filtering as user types
- Smooth fade transitions when cards appear/disappear (animate-in)
- Empty state: Centered message with illustration placeholder

## Two-Tone Color Application Strategy

**Background Color** (Primary Surface):
- Main app background
- Card backgrounds
- Navigation bar background
- Modal backgrounds

**Foreground Color** (Contrast Element):
- Card borders (border-2)
- Search bar section background (inverted section)
- Selected filter pills
- Accent elements like dividers
- Icon fills and strokes
- Button backgrounds

**Contrast Principles**:
- Maintain WCAG AAA contrast ratios between the two tones
- Use foreground sparingly for maximum impact
- Text should have sufficient contrast against both tones

## Responsive Behavior

**Desktop (lg:)**: 4-column grid, full-width search bar, horizontal navigation
**Tablet (md:)**: 2-column grid, condensed navigation, full-width search
**Mobile (base)**: Single column, hamburger menu, stacked filters

**Breakpoint Strategy**:
- Mobile-first approach
- Cards maintain comfortable size at all breakpoints
- Typography scales down gracefully (text-4xl on mobile vs text-6xl on desktop)

## Data Visualization Hierarchy

**Primary**: Large price numbers (most visual weight)
**Secondary**: Percentage change indicators (color-coded, medium weight)
**Tertiary**: Sparkline charts (contextual, low opacity)
**Quaternary**: Metadata like market cap, volume (smallest text, uppercase labels)

## Accessibility Considerations

- All interactive elements have 44x44px minimum touch target
- Color is never the only indicator (use icons + text for price changes)
- Skip navigation link for keyboard users
- Focus states: 2px ring offset in foreground color
- Screen reader labels for icon-only buttons
- Announcement of price updates for screen readers

## Performance Considerations

- Lazy load crypto card images (logos)
- Virtual scrolling for large lists (100+ cryptocurrencies)
- Debounced search input
- Optimize chart rendering (canvas over SVG for many sparklines)
- Preload critical fonts

## No Images Required

This is a data-centric application where visual interest comes from the sharp two-tone design system, typography hierarchy, and data visualization. No hero images or decorative imagery needed - the interface should feel clean, precise, and focused entirely on the cryptocurrency data.
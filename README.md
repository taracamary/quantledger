# QuantLedger — Crypto Portfolio Dashboard

A modern, responsive crypto portfolio management dashboard built with React and Vite. Designed as a frontend engineering showcase featuring real-time state management, component architecture, and dark/light theme support.

![Dashboard Preview](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite) ![SCSS](https://img.shields.io/badge/SCSS-BEM-CC6699?logo=sass)

## Features

- **Dashboard** — portfolio net worth calculated from live wallet state, SVG analytics chart, recent activity feed
- **Wallets** — manage BTC, ETH, USDT wallets; Send/Receive modal with transaction logging
- **Transactions** — filterable & paginated history table (search by ID or asset, filter by type/status)
- **Settings** — profile editing with simulated async save, 2FA and notification toggles
- **Dark / Light theme** — persisted to `localStorage`, respects `prefers-color-scheme`
- **Toast notifications** — global context-driven notification system
- **Responsive layout** — collapsible sidebar with overlay for mobile

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (JSX) |
| Bundler | Vite 5 |
| Styling | SCSS + BEM + CSS Custom Properties |
| State | React Context + useState/useMemo |
| Package manager | npm |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

The dev server starts at `http://localhost:5173` by default.

## Project Structure

```
src/
├── App.jsx                  # Root component — global state, view routing
├── main.jsx                 # React entry point
├── context/
│   ├── ThemeContext.jsx      # Dark/light theme provider
│   └── ToastContext.jsx      # Toast notification provider
├── layout/
│   ├── Sidebar/             # Navigation sidebar (responsive)
│   └── Header/              # Top bar with theme toggle
├── views/
│   ├── DashboardView/       # Overview: stats, chart, recent transactions
│   ├── WalletsView/         # Wallet cards with Send/Receive modals
│   ├── TransactionsView/    # Filterable transaction history
│   └── SettingsView/        # Profile & security settings
├── components/
│   ├── Button/              # Reusable button (variant + size props)
│   ├── Modal/               # Accessible modal (Escape key, scroll-lock)
│   └── Toast/               # Toast notification container
└── styles/
    ├── _variables.scss       # Design tokens (CSS custom properties + theme)
    ├── _mixins.scss          # Responsive breakpoints, flex helpers
    ├── _reset.scss           # CSS reset
    └── main.scss             # Global layout styles
```

## Deployment

This project is configured for zero-config deployment on **Vercel**. Connect the repository and Vercel will automatically detect Vite and run `npm run build`.

```bash
# Manual deploy via Vercel CLI
npx vercel --prod
```

## License

MIT

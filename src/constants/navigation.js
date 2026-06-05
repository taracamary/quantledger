/**
 * View identifier constants — used in App routing and Sidebar nav
 * Centralised here so that typos fail loudly (undefined key)
 * rather than silently rendering nothing
 */
export const VIEWS = {
  DASHBOARD:    'dashboard',
  WALLETS:      'wallets',
  TRANSACTIONS: 'transactions',
  SETTINGS:     'settings',
};

/**
 * Declarative nav config consumed by Sidebar
 * Adding a new screen only requires one entry here + one in App's VIEW_MAP
 */
export const NAV_ITEMS = [
  { id: VIEWS.DASHBOARD,    label: 'Dashboard',    icon: '📊' },
  { id: VIEWS.WALLETS,      label: 'Wallets',      icon: '💼' },
  { id: VIEWS.TRANSACTIONS, label: 'Transactions', icon: '🔄' },
  { id: VIEWS.SETTINGS,     label: 'Settings',     icon: '⚙️' },
];

import React, { useState } from 'react';
import Sidebar from './layout/Sidebar/Sidebar';
import Header from './layout/Header/Header';

import DashboardView from './views/DashboardView/DashboardView';
import WalletsView from './views/WalletsView/WalletsView';
import TransactionsView from './views/TransactionsView/TransactionsView';
import SettingsView from './views/SettingsView/SettingsView';

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const [wallets, setWallets] = useState([
    { id: 'w-1', name: 'Bitcoin Wallet', asset: 'BTC', balance: 1.2450, rate: 65000, icon: '₿' },
    { id: 'w-2', name: 'Ethereum Asset', asset: 'ETH', balance: 14.8000, rate: 3200, icon: '♦' },
    { id: 'w-3', name: 'Tether Stable', asset: 'USDT', balance: 5250.00, rate: 1, icon: '₮' },
  ]);

  const [transactions, setTransactions] = useState([
    { id: 'TX-1001', type: 'Deposit', asset: 'BTC', amount: '0.0450', fiat: '$2,925.00', status: 'Completed', date: '2026-05-27 14:22' },
    { id: 'TX-1002', type: 'Withdrawal', asset: 'EUR', amount: '450.00', fiat: '$486.00', status: 'Completed', date: '2026-05-26 18:40' },
    { id: 'TX-1003', type: 'Trade', asset: 'ETH/BTC', amount: '1.2000', fiat: '$3,600.00', status: 'Pending', date: '2026-05-25 11:15' },
    { id: 'TX-1004', type: 'Deposit', asset: 'USDT', amount: '1,500.00', fiat: '$1,500.00', status: 'Completed', date: '2026-05-24 09:30' },
    { id: 'TX-1005', type: 'Withdrawal', asset: 'BTC', amount: '0.0120', fiat: '$780.00', status: 'Failed', date: '2026-05-22 16:05' },
    { id: 'TX-1006', type: 'Trade', asset: 'SOL/USDT', amount: '15.4000', fiat: '$2,156.00', status: 'Completed', date: '2026-05-21 20:12' },
    { id: 'TX-1007', type: 'Deposit', asset: 'ETH', amount: '0.7500', fiat: '$2,250.00', status: 'Completed', date: '2026-05-20 13:45' },
    { id: 'TX-1008', type: 'Withdrawal', asset: 'USDT', amount: '300.00', fiat: '$300.00', status: 'Pending', date: '2026-05-19 10:02' },
  ]);

  const addTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView wallets={wallets} transactions={transactions} />;
      case 'wallets':
        return <WalletsView wallets={wallets} setWallets={setWallets} onAddTx={addTransaction} />;
      case 'transactions':
        return <TransactionsView transactions={transactions} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView wallets={wallets} transactions={transactions} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={closeSidebar} 
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar} />
      )}

      <div className="app-layout__main">
        <Header onToggleSidebar={toggleSidebar} />
        <main className="app-layout__content">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
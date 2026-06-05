import React, { useState } from 'react';
import { VIEWS } from './constants/navigation';
import Sidebar from './layout/Sidebar/Sidebar';
import Header from './layout/Header/Header';
import DashboardView from './views/DashboardView/DashboardView';
import WalletsView from './views/WalletsView/WalletsView';
import TransactionsView from './views/TransactionsView/TransactionsView';
import SettingsView from './views/SettingsView/SettingsView';

const VIEW_MAP = {
  [VIEWS.DASHBOARD]:    DashboardView,
  [VIEWS.WALLETS]:      WalletsView,
  [VIEWS.TRANSACTIONS]: TransactionsView,
  [VIEWS.SETTINGS]:     SettingsView,
};

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState(VIEWS.DASHBOARD);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar  = () => setIsSidebarOpen(false);

  const CurrentView = VIEW_MAP[currentView] ?? DashboardView;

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
          <CurrentView />
        </main>
      </div>
    </div>
  );
};

export default App;

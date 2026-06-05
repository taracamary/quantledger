import React, { useState, useMemo } from 'react';
import { useAppData } from '../../context/AppDataContext';
import Badge, { STATUS_VARIANT } from '../../components/Badge/Badge';
import './DashboardView.scss';

const DashboardView = () => {
  const { wallets, transactions } = useAppData();
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const totalNetWorth = useMemo(() => {
    const sum = wallets.reduce((acc, w) => acc + w.balance * w.rate, 0);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(sum);
  }, [wallets]);

  const stats = [
    { id: 1, title: 'Total Net Worth',       value: totalNetWorth,  change: '+6.2%',  isPositive: true,  icon: '💰' },
    { id: 2, title: '24h Profit / Loss',     value: '+$1,420.50',   change: '+12.4%', isPositive: true,  icon: '📈' },
    { id: 3, title: 'Total Volume (Monthly)',value: '$84,192.00',   change: '-2.1%',  isPositive: false, icon: '🔄' },
  ];

  const chartData = [
    { day: 'Mon', label: '$120k' },
    { day: 'Tue', label: '$135k' },
    { day: 'Wed', label: '$130k' },
    { day: 'Thu', label: '$142k' },
    { day: 'Fri', label: '$138k' },
    { day: 'Sat', label: '$148k' },
    { day: 'Sun', label: totalNetWorth },
  ];

  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="dashboard-view">
      <div className="dashboard-view__header">
        <h1 className="dashboard-view__title">Performance Dashboard</h1>
        <p className="dashboard-view__subtitle">Welcome back, Sarah! Here is your asset overview for today.</p>
      </div>

      {/* Metric cards */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-card">
            <div className="stat-card__main">
              <span className="stat-card__title">{stat.title}</span>
              <h2 className="stat-card__value">{stat.value}</h2>
            </div>
            <div className="stat-card__meta">
              <div className="stat-card__icon">{stat.icon}</div>
              <span className={`trend-badge ${stat.isPositive ? 'trend-badge--up' : 'trend-badge--down'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-main-grid">

        {/* Portfolio chart */}
        <div className="dashboard-card chart-section">
          <div className="dashboard-card__header">
            <h3 className="dashboard-card__title">Portfolio Growth (7 Days)</h3>
            {hoveredPoint !== null && (
              <span className="chart-tooltip-value">
                Value: <strong>{chartData[hoveredPoint].label}</strong>
              </span>
            )}
          </div>

          <div className="chart-container">
            <svg viewBox="0 0 700 250" className="analytics-svg">
              <line x1="0" y1="50"  x2="700" y2="50"  className="svg-grid-line" />
              <line x1="0" y1="125" x2="700" y2="125" className="svg-grid-line" />
              <line x1="0" y1="200" x2="700" y2="200" className="svg-grid-line" />

              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="var(--brand-primary)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              <path
                d="M 20 200 L 20 160 L 130 130 L 240 140 L 350 110 L 460 120 L 570 80 L 680 70 L 680 200 Z"
                fill="url(#chartGradient)"
              />
              <path
                d="M 20 160 L 130 130 L 240 140 L 350 110 L 460 120 L 570 80 L 680 70"
                fill="none"
                stroke="var(--brand-primary)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {[160, 130, 140, 110, 120, 80, 70].map((y, i) => (
                <circle
                  key={i}
                  cx={20 + i * 110}
                  cy={y}
                  r={hoveredPoint === i ? '7' : '4'}
                  fill="var(--bg-card)"
                  stroke="var(--brand-primary)"
                  strokeWidth={hoveredPoint === i ? '4' : '3'}
                  style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              ))}
            </svg>

            <div className="chart-x-axis">
              {chartData.map((d, i) => (
                <span
                  key={i}
                  className={`x-axis-label ${hoveredPoint === i ? 'x-axis-label--active' : ''}`}
                >
                  {d.day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent transactions */}
        <div className="dashboard-card recent-section">
          <div className="dashboard-card__header">
            <h3 className="dashboard-card__title">Recent Operations</h3>
          </div>

          <div className="recent-list">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="recent-item">
                <div className="recent-item__left">
                  <div className={`tx-icon-stub tx-icon-stub--${tx.type.toLowerCase()}`}>
                    {tx.type === 'Deposit' ? '⬇️' : tx.type === 'Withdrawal' ? '⬆️' : '💱'}
                  </div>
                  <div className="recent-item__info">
                    <h4>{tx.type} {tx.asset}</h4>
                    <span>{tx.date}</span>
                  </div>
                </div>
                <div className="recent-item__right">
                  <span className="recent-item__amount">{tx.amount}</span>
                  <Badge variant={STATUS_VARIANT[tx.status]}>{tx.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardView;

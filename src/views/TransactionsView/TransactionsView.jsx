import React, { useState, useMemo } from 'react';
import { useAppData } from '../../context/AppDataContext';
import Badge, { STATUS_VARIANT } from '../../components/Badge/Badge';
import './TransactionsView.scss';

const ITEMS_PER_PAGE = 5;

const TransactionsView = () => {
  const { transactions } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch = 
        tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.asset.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = typeFilter === 'All' || tx.type === typeFilter;
      const matchesStatus = statusFilter === 'All' || tx.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [transactions, searchQuery, typeFilter, statusFilter]);

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE) || 1;

  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTransactions, currentPage]);

  return (
    <div className="transactions-view">
      <div className="transactions-view__header">
        <h1 className="transactions-view__title">Transaction History</h1>
        <p className="transactions-view__subtitle">Monitor, filter, and export your ecosystem financial operations.</p>
      </div>

      {/* Search and filters */}
      <div className="filters-panel">
        <div className="filters-panel__search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by Asset or TX ID..."
            value={searchQuery}
            onChange={(e) => handleFilterChange(setSearchQuery, e.target.value)}
          />
        </div>

        <div className="filters-panel__selects">
          <div className="select-wrapper">
            <select 
              value={typeFilter} 
              onChange={(e) => handleFilterChange(setTypeFilter, e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Deposit">Deposit</option>
              <option value="Withdrawal">Withdrawal</option>
              <option value="Trade">Trade</option>
            </select>
          </div>

          <div className="select-wrapper">
            <select 
              value={statusFilter} 
              onChange={(e) => handleFilterChange(setStatusFilter, e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions table */}
      <div className="table-container">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Type</th>
              <th>Asset</th>
              <th className="text-right">Amount</th>
              <th className="text-right">Value (USD)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.length > 0 ? (
              paginatedTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="tx-table__id">{tx.id}</td>
                  <td className="tx-table__date">{tx.date}</td>
                  <td>
                    <Badge variant={tx.type.toLowerCase()}>{tx.type}</Badge>
                  </td>
                  <td className="tx-table__asset">{tx.asset}</td>
                  <td className={`text-right font-mono ${tx.type === 'Deposit' ? 'text-success' : tx.type === 'Withdrawal' ? 'text-danger' : ''}`}>
                    {tx.type === 'Withdrawal' ? '-' : tx.type === 'Deposit' ? '+' : ''}{tx.amount}
                  </td>
                  <td className="text-right font-mono">{tx.fiat}</td>
                  <td>
                    <Badge variant={STATUS_VARIANT[tx.status]}>{tx.status}</Badge>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="table-empty-state">
                  No transactions found matching the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination__btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            &larr; Previous
          </button>
          
          <div className="pagination__info">
            Page <strong>{currentPage}</strong> of {totalPages}
          </div>

          <button
            className="pagination__btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next &rarr;
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionsView;

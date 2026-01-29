import React, { useState, useEffect } from 'react';
import { saleService } from '../services/saleService';
import { SearchIcon, RefreshIcon } from './Icons';
import './Reports.css';

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadSales();
  }, []);

  const loadSales = async () => {
    try {
      setLoading(true);
      const data = await saleService.getAllSales();
      setSales(data || []);
      setError('');
    } catch (error) {
      console.error('Error loading sales:', error);
      setError('Failed to load sales data');
      setSales([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredSales = sales.filter(sale => {
    const matchesFilter = filter === 'all' || 
      (filter === 'today' && isToday(sale.timestamp)) ||
      (filter === 'week' && isThisWeek(sale.timestamp));
    
    const matchesSearch = !searchTerm || 
      sale.transactionId?.toString().includes(searchTerm) ||
      sale.total?.toString().includes(searchTerm);
    
    return matchesFilter && matchesSearch;
  });

  const isToday = (dateString) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isThisWeek = (dateString) => {
    if (!dateString) return false;
    const date = new Date(dateString);
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);
    return date >= weekAgo;
  };

  const totalRevenue = filteredSales.reduce((sum, sale) => sum + (parseFloat(sale.total) || 0), 0);
  const totalTransactions = filteredSales.length;
  const averageSale = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  if (loading) {
    return (
      <div className="reports-container">
        <div className="loading-spinner">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h1>Sales Reports</h1>
        <p className="reports-subtitle">View and analyze your sales transactions</p>
      </div>

      <div className="reports-stats">
        <div className="report-stat-card">
          <div className="report-stat-icon">💰</div>
          <div className="report-stat-content">
            <h3>Total Revenue</h3>
            <p className="report-stat-value">${totalRevenue.toFixed(2)}</p>
          </div>
        </div>
        <div className="report-stat-card">
          <div className="report-stat-icon">📊</div>
          <div className="report-stat-content">
            <h3>Transactions</h3>
            <p className="report-stat-value">{totalTransactions}</p>
          </div>
        </div>
        <div className="report-stat-card">
          <div className="report-stat-icon">📈</div>
          <div className="report-stat-content">
            <h3>Average Sale</h3>
            <p className="report-stat-value">${averageSale.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="reports-filters">
        <div className="filter-group">
          <label>Filter by:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
          </select>
        </div>
        <div className="search-group">
          <div className="search-input-wrapper">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by transaction ID or amount..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
        <button onClick={loadSales} className="refresh-button">
          <RefreshIcon />
          <span>Refresh</span>
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="reports-table-container">
        {filteredSales.length === 0 ? (
          <div className="empty-state">
            <p>No sales found</p>
            <p className="empty-subtitle">Start processing sales to see them here</p>
          </div>
        ) : (
          <table className="reports-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Date & Time</th>
                <th>Subtotal</th>
                <th>Discount</th>
                <th>Tax</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale, index) => (
                <tr key={sale.transactionId || index}>
                  <td className="transaction-id">#{sale.transactionId || 'N/A'}</td>
                  <td>{sale.timestamp ? new Date(sale.timestamp).toLocaleString() : 'N/A'}</td>
                  <td>${parseFloat(sale.subtotal || 0).toFixed(2)}</td>
                  <td>
                    {parseFloat(sale.discount || 0) > 0 ? (
                      <span className="discount-badge">-${parseFloat(sale.discount).toFixed(2)}</span>
                    ) : (
                      '$0.00'
                    )}
                  </td>
                  <td>${parseFloat(sale.tax || 0).toFixed(2)}</td>
                  <td className="total-amount">${parseFloat(sale.total || 0).toFixed(2)}</td>
                  <td>
                    <button className="view-button" onClick={() => alert(`Transaction Details:\nID: ${sale.transactionId}\nTotal: $${parseFloat(sale.total || 0).toFixed(2)}`)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Reports;


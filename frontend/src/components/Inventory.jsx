import React, { useState, useEffect } from 'react';
import { itemService } from '../services/itemService';
import { SearchIcon, RefreshIcon } from './Icons';
import './Inventory.css';

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await itemService.getAllItems();
      setItems(data);
      setError('');
    } catch (error) {
      console.error('Error loading items:', error);
      setError('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.itemId.toString().includes(searchTerm);
    
    const matchesType = typeFilter === 'all' || item.itemType === typeFilter;
    
    const matchesStock = stockFilter === 'all' ||
      (stockFilter === 'in-stock' && item.quantity > 10) ||
      (stockFilter === 'low-stock' && item.quantity > 0 && item.quantity <= 10) ||
      (stockFilter === 'out-of-stock' && item.quantity === 0);
    
    return matchesSearch && matchesType && matchesStock;
  });

  const itemTypes = ['all', ...new Set(items.map(item => item.itemType))];
  
  const stats = {
    total: items.length,
    available: items.filter(i => i.quantity > 0).length,
    lowStock: items.filter(i => i.quantity > 0 && i.quantity < 10).length,
    outOfStock: items.filter(i => i.quantity === 0).length,
    totalValue: items.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0)
  };

  if (loading) {
    return (
      <div className="inventory-container">
        <div className="loading-spinner">Loading inventory...</div>
      </div>
    );
  }

  return (
    <div className="inventory-container">
      <div className="inventory-header">
        <h1>Inventory Management</h1>
        <p className="inventory-subtitle">Manage and monitor your inventory</p>
      </div>

      <div className="inventory-stats-grid">
        <div className="inventory-stat-card total">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Total Items</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="inventory-stat-card available">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>Available</h3>
            <p className="stat-value">{stats.available}</p>
          </div>
        </div>
        <div className="inventory-stat-card low">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <h3>Low Stock</h3>
            <p className="stat-value">{stats.lowStock}</p>
          </div>
        </div>
        <div className="inventory-stat-card out">
          <div className="stat-icon">❌</div>
          <div className="stat-info">
            <h3>Out of Stock</h3>
            <p className="stat-value">{stats.outOfStock}</p>
          </div>
        </div>
        <div className="inventory-stat-card value">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Total Value</h3>
            <p className="stat-value">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="inventory-filters">
        <div className="filter-group">
          <label>Search</label>
          <div className="filter-input-wrapper">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
        <div className="filter-group">
          <label>Type</label>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="filter-select"
          >
            {itemTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label>Stock Status</label>
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All</option>
            <option value="in-stock">In Stock</option>
            <option value="low-stock">Low Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
        <button onClick={loadItems} className="refresh-button">
          <RefreshIcon />
          <span>Refresh</span>
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="inventory-table-container">
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>No items found</p>
            <p className="empty-subtitle">Try adjusting your filters</p>
          </div>
        ) : (
          <table className="inventory-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map(item => {
                const status = item.quantity === 0 ? 'out' : 
                              item.quantity < 10 ? 'low' : 'in';
                return (
                  <tr key={item.itemId} className={`status-${status}`}>
                    <td className="item-id">#{item.itemId}</td>
                    <td className="item-name">{item.name}</td>
                    <td className="item-type">
                      <span className="type-badge">{item.itemType}</span>
                    </td>
                    <td className="item-price">${parseFloat(item.price).toFixed(2)}</td>
                    <td className="item-quantity">
                      <span className={`quantity-badge ${status}`}>
                        {item.quantity}
                      </span>
                    </td>
                    <td className="item-value">
                      ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                    </td>
                    <td>
                      {status === 'out' ? (
                        <span className="status-badge out">Out of Stock</span>
                      ) : status === 'low' ? (
                        <span className="status-badge low">Low Stock</span>
                      ) : (
                        <span className="status-badge in">In Stock</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Inventory;

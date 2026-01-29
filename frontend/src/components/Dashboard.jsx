import React, { useState, useEffect } from 'react';
import { itemService } from '../services/itemService';
import { saleService } from '../services/saleService';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalItems: 0,
    availableItems: 0,
    lowStockItems: 0,
    outOfStockItems: 0,
    totalSales: 0,
    todaySales: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    averageSale: 0
  });
  const [loading, setLoading] = useState(true);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [recentSales, setRecentSales] = useState([]);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Load items
      const items = await itemService.getAllItems();
      const availableItems = items.filter(i => i.quantity > 0);
      const lowStockItemsList = items.filter(i => i.quantity > 0 && i.quantity < 10);
      const outOfStockItems = items.filter(i => i.quantity === 0);
      
      // Load sales
      let sales = [];
      try {
        sales = await saleService.getAllSales();
      } catch (e) {
        console.log('Sales data not available');
      }
      
      const today = new Date().toDateString();
      const todaySalesList = sales.filter(sale => {
        if (sale.timestamp) {
          return new Date(sale.timestamp).toDateString() === today;
        }
        return false;
      });
      
      const totalRevenue = sales.reduce((sum, sale) => sum + (parseFloat(sale.total) || 0), 0);
      const todayRevenue = todaySalesList.reduce((sum, sale) => sum + (parseFloat(sale.total) || 0), 0);
      const averageSale = sales.length > 0 ? totalRevenue / sales.length : 0;
      
      setStats({
        totalItems: items.length,
        availableItems: availableItems.length,
        lowStockItems: lowStockItemsList.length,
        outOfStockItems: outOfStockItems.length,
        totalSales: sales.length,
        todaySales: todaySalesList.length,
        totalRevenue,
        todayRevenue,
        averageSale
      });
      
      setLowStockItems(lowStockItemsList.slice(0, 5));
      setRecentSales(sales.slice(-5).reverse());
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p className="dashboard-subtitle">Real-time insights and analytics</p>
        </div>
        <div className="header-actions">
          <button onClick={loadDashboardData} className="refresh-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 16V10H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13 1C11.6739 1.30488 10.4021 1.82147 9.22882 2.52932C8.05552 3.23718 7.00549 4.12772 6.12 5.16L1 10M19 10L13.88 14.84C13.0045 15.8723 11.9545 16.7628 10.7812 17.4707C9.60786 18.1785 8.33614 18.6951 7.01 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Refresh
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6312 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6312 13.6815 18 14.5717 18 15.5C18 16.4283 17.6312 17.3185 16.9749 17.9749C16.3185 18.6312 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Total Revenue</h3>
            <p className="stat-value">${stats.totalRevenue.toFixed(2)}</p>
            <span className="stat-change positive">All time</span>
          </div>
        </div>

        <div className="stat-card sales">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 7H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Total Sales</h3>
            <p className="stat-value">{stats.totalSales}</p>
            <span className="stat-change">Transactions</span>
          </div>
        </div>

        <div className="stat-card today">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Today's Revenue</h3>
            <p className="stat-value">${stats.todayRevenue.toFixed(2)}</p>
            <span className="stat-change positive">{stats.todaySales} sales today</span>
          </div>
        </div>

        <div className="stat-card items">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Inventory Items</h3>
            <p className="stat-value">{stats.totalItems}</p>
            <span className="stat-change">{stats.availableItems} available</span>
          </div>
        </div>

        <div className="stat-card average">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M7 16L12 11L16 15L21 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Average Sale</h3>
            <p className="stat-value">${stats.averageSale.toFixed(2)}</p>
            <span className="stat-change">Per transaction</span>
          </div>
        </div>

        <div className="stat-card alerts">
          <div className="stat-icon-wrapper">
            <svg className="stat-icon" viewBox="0 0 24 24" fill="none">
              <path d="M10.29 3.86L1.82 18C1.64538 18.3024 1.55299 18.6453 1.55299 18.9945C1.55299 19.3437 1.64538 19.6866 1.82 19.989C1.99463 20.2914 2.24422 20.5421 2.54469 20.7148C2.84516 20.8875 3.18534 20.9759 3.53 21H20.47C20.8147 20.9759 21.1548 20.8875 21.4553 20.7148C21.7558 20.5421 22.0054 20.2914 22.18 19.989C22.3546 19.6866 22.447 19.3437 22.447 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5322 3.56631 13.2805 3.32312 12.9812 3.15447C12.6819 2.98581 12.3438 2.89725 12 2.89725C11.6562 2.89725 11.3181 2.98581 11.0188 3.15447C10.7195 3.32312 10.4678 3.56631 10.29 3.86V3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 9V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Low Stock Alerts</h3>
            <p className="stat-value">{stats.lowStockItems}</p>
            <span className="stat-change warning">Items need attention</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card inventory-status">
          <div className="card-header">
            <h2>Inventory Status</h2>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="inventory-status-list">
            <div className="status-item">
              <div className="status-indicator available"></div>
              <div className="status-info">
                <span className="status-label">In Stock</span>
                <span className="status-value">{stats.availableItems} items</span>
              </div>
              <div className="status-percentage">
                {stats.totalItems > 0 ? Math.round((stats.availableItems / stats.totalItems) * 100) : 0}%
              </div>
            </div>
            <div className="status-item">
              <div className="status-indicator low"></div>
              <div className="status-info">
                <span className="status-label">Low Stock</span>
                <span className="status-value">{stats.lowStockItems} items</span>
              </div>
              <div className="status-percentage">
                {stats.totalItems > 0 ? Math.round((stats.lowStockItems / stats.totalItems) * 100) : 0}%
              </div>
            </div>
            <div className="status-item">
              <div className="status-indicator out"></div>
              <div className="status-info">
                <span className="status-label">Out of Stock</span>
                <span className="status-value">{stats.outOfStockItems} items</span>
              </div>
              <div className="status-percentage">
                {stats.totalItems > 0 ? Math.round((stats.outOfStockItems / stats.totalItems) * 100) : 0}%
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card low-stock-alerts">
          <div className="card-header">
            <h2>Low Stock Alerts</h2>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M10.29 3.86L1.82 18C1.64538 18.3024 1.55299 18.6453 1.55299 18.9945C1.55299 19.3437 1.64538 19.6866 1.82 19.989C1.99463 20.2914 2.24422 20.5421 2.54469 20.7148C2.84516 20.8875 3.18534 20.9759 3.53 21H20.47C20.8147 20.9759 21.1548 20.8875 21.4553 20.7148C21.7558 20.5421 22.0054 20.2914 22.18 19.989C22.3546 19.6866 22.447 19.3437 22.447 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5322 3.56631 13.2805 3.32312 12.9812 3.15447C12.6819 2.98581 12.3438 2.89725 12 2.89725C11.6562 2.89725 11.3181 2.98581 11.0188 3.15447C10.7195 3.32312 10.4678 3.56631 10.29 3.86V3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {lowStockItems.length === 0 ? (
            <div className="empty-state">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" opacity="0.3">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p>All items are well stocked</p>
            </div>
          ) : (
            <div className="alert-list">
              {lowStockItems.map(item => (
                <div key={item.itemId} className="alert-item">
                  <div className="alert-info">
                    <span className="alert-name">{item.name}</span>
                    <span className="alert-details">
                      <span className="alert-price">${parseFloat(item.price).toFixed(2)}</span>
                      <span className="alert-quantity">Only {item.quantity} left</span>
                    </span>
                  </div>
                  <div className="alert-badge">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M10.29 3.86L1.82 18C1.64538 18.3024 1.55299 18.6453 1.55299 18.9945C1.55299 19.3437 1.64538 19.6866 1.82 19.989C1.99463 20.2914 2.24422 20.5421 2.54469 20.7148C2.84516 20.8875 3.18534 20.9759 3.53 21H20.47C20.8147 20.9759 21.1548 20.8875 21.4553 20.7148C21.7558 20.5421 22.0054 20.2914 22.18 19.989C22.3546 19.6866 22.447 19.3437 22.447 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5322 3.56631 13.2805 3.32312 12.9812 3.15447C12.6819 2.98581 12.3438 2.89725 12 2.89725C11.6562 2.89725 11.3181 2.98581 11.0188 3.15447C10.7195 3.32312 10.4678 3.56631 10.29 3.86V3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {recentSales.length > 0 && (
        <div className="dashboard-card recent-sales">
          <div className="card-header">
            <h2>Recent Sales</h2>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="sales-list">
            {recentSales.map((sale, index) => (
              <div key={sale.transactionId || index} className="sale-item">
                <div className="sale-info">
                  <span className="sale-id">Transaction #{sale.transactionId || 'N/A'}</span>
                  <span className="sale-date">
                    {sale.timestamp ? new Date(sale.timestamp).toLocaleString() : 'N/A'}
                  </span>
                </div>
                <div className="sale-amount">${parseFloat(sale.total || 0).toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

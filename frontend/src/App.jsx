import React, { useState, useEffect } from 'react';
import { authService } from './services/authService';
import Sale from './components/Sale';
import Inventory from './components/Inventory';
import Dashboard from './components/Dashboard';
import Reports from './components/Reports';
import EmployeeManagement from './components/EmployeeManagement';
import ToastContainer from './components/ToastContainer';
import { useToast } from './hooks/useToast';
import { DashboardIcon, SaleIcon, InventoryIcon, ReportsIcon, SettingsIcon, LogoutIcon } from './components/Icons';
import './App.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [position, setPosition] = useState('');
  const [currentView, setCurrentView] = useState('dashboard');
  const toast = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const data = await authService.login(username, password);
      
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('employeeId', data.employeeId);
        localStorage.setItem('position', data.position);
        setPosition(data.position);
        setLoggedIn(true);
        toast.success(`Welcome back, ${data.position}!`);
      } else {
        setError(data.message || 'Invalid username or password');
        toast.error(data.message || 'Invalid username or password');
      }
    } catch (err) {
      setError('Connection error. Make sure backend is running on port 8080');
      toast.error('Connection error. Make sure backend is running on port 8080');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('employeeId');
    localStorage.removeItem('position');
    setLoggedIn(false);
    setUsername('');
    setPassword('');
    setPosition('');
    setCurrentView('dashboard');
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedPosition = localStorage.getItem('position');
    if (token) {
      setLoggedIn(true);
      setPosition(storedPosition);
      // Set default view based on role
      if (storedPosition === 'Cashier') {
        setCurrentView('sale');
      } else {
        setCurrentView('dashboard');
      }
    }
  }, []);

  if (!loggedIn) {
    return (
      <div className="App login-page">
        <div className="login-wrapper">
          <div className="login-container">
            <div className="login-header">
              <div className="logo-container">
                <svg className="logo-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="30" width="60" height="50" rx="5" fill="url(#gradient1)"/>
                  <rect x="30" y="40" width="40" height="30" rx="3" fill="white" opacity="0.9"/>
                  <circle cx="50" cy="55" r="8" fill="url(#gradient2)"/>
                  <path d="M45 55L48 58L55 51" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <defs>
                    <linearGradient id="gradient1" x1="20" y1="30" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#667eea"/>
                      <stop offset="1" stopColor="#764ba2"/>
                    </linearGradient>
                    <linearGradient id="gradient2" x1="42" y1="47" x2="58" y2="63" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#48bb78"/>
                      <stop offset="1" stopColor="#38a169"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h1>POS System</h1>
              <p className="login-subtitle">Professional Point of Sale Management</p>
            </div>
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>
              {error && <div className="error-message">{error}</div>}
              <button type="submit" className="login-button">Sign In</button>
            </form>
            <div className="credentials-info">
              <p className="credentials-title">Demo Credentials</p>
              <div className="credentials-list">
                <div className="credential-item">
                  <span className="role-badge admin">Admin</span>
                  <span>admin / admin123</span>
                </div>
                <div className="credential-item">
                  <span className="role-badge cashier">Cashier</span>
                  <span>cashier / cashier123</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-left">
          <div className="logo-small">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="30" width="60" height="50" rx="5" fill="url(#headerGradient1)"/>
              <rect x="30" y="40" width="40" height="30" rx="3" fill="white" opacity="0.9"/>
              <circle cx="50" cy="55" r="8" fill="url(#headerGradient2)"/>
              <path d="M45 55L48 58L55 51" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="headerGradient1" x1="20" y1="30" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#667eea"/>
                  <stop offset="1" stopColor="#764ba2"/>
                </linearGradient>
                <linearGradient id="headerGradient2" x1="42" y1="47" x2="58" y2="63" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#48bb78"/>
                  <stop offset="1" stopColor="#38a169"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>POS System</h1>
        </div>
        <div className="header-right">
          <div className="user-profile">
            <div className="user-avatar">{position ? position.charAt(0) : 'U'}</div>
            <div className="user-details">
              <span className="user-name">{position || 'User'}</span>
              <span className="user-role">{position === 'Admin' ? 'Administrator' : position === 'Cashier' ? 'Cashier' : 'User'}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="logout-button">
            <LogoutIcon />
            <span>Logout</span>
          </button>
        </div>
      </header>
      <nav className="main-nav">
        {position === 'Admin' && (
          <button 
            className={`nav-button ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            <DashboardIcon />
            <span>Dashboard</span>
          </button>
        )}
        <button 
          className={`nav-button ${currentView === 'sale' ? 'active' : ''}`}
          onClick={() => setCurrentView('sale')}
        >
          <SaleIcon />
          <span>Point of Sale</span>
        </button>
        {position === 'Admin' && (
          <>
            <button 
              className={`nav-button ${currentView === 'inventory' ? 'active' : ''}`}
              onClick={() => setCurrentView('inventory')}
            >
              <InventoryIcon />
              <span>Inventory</span>
            </button>
            <button 
              className={`nav-button ${currentView === 'reports' ? 'active' : ''}`}
              onClick={() => setCurrentView('reports')}
            >
              <ReportsIcon />
              <span>Reports</span>
            </button>
            <button 
              className={`nav-button ${currentView === 'admin' ? 'active' : ''}`}
              onClick={() => setCurrentView('admin')}
            >
              <SettingsIcon />
              <span>Admin</span>
            </button>
          </>
        )}
      </nav>
      <main className="main-content">
        {/* Admin-only views */}
        {position === 'Admin' && currentView === 'dashboard' && <Dashboard />}
        {position === 'Admin' && currentView === 'inventory' && <Inventory />}
        {position === 'Admin' && currentView === 'reports' && <Reports />}
        {position === 'Admin' && currentView === 'admin' && <EmployeeManagement />}
        
        {/* Cashier and Admin can access */}
        {currentView === 'sale' && <Sale />}
        
        {/* Redirect cashiers away from admin views */}
        {position === 'Cashier' && (currentView === 'dashboard' || currentView === 'inventory' || currentView === 'reports' || currentView === 'admin') && (
          <div className="access-denied">
            <div className="access-denied-content">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" style={{ marginBottom: '24px', opacity: 0.5 }}>
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h2>Access Restricted</h2>
              <p>This section is only available to Administrators.</p>
              <p className="access-subtitle">As a Cashier, you can access:</p>
              <ul className="access-list">
                <li>✓ Point of Sale</li>
              </ul>
              <button 
                className="access-button"
                onClick={() => setCurrentView('sale')}
              >
                Go to Point of Sale
              </button>
            </div>
          </div>
        )}
      </main>
      <ToastContainer toasts={toast.toasts} removeToast={toast.removeToast} />
    </div>
  );
}

export default App;


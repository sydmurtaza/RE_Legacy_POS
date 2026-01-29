import React, { useState, useEffect } from 'react';
import { employeeService } from '../services/employeeService';
import { SettingsIcon, SearchIcon, RefreshIcon } from './Icons';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data || []);
      setError('');
    } catch (error) {
      console.error('Error loading employees:', error);
      if (error.response?.status === 403) {
        setError('Access denied. Admin privileges required.');
      } else {
        setError('Failed to load employees');
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = !searchTerm || 
      emp.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.lastName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || emp.position === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: employees.length,
    admins: employees.filter(e => e.position === 'Admin').length,
    cashiers: employees.filter(e => e.position === 'Cashier').length
  };

  if (loading) {
    return (
      <div className="employee-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading employees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-container">
      <div className="employee-header">
        <div>
          <h1>Employee Management</h1>
          <p className="employee-subtitle">Manage your team members and access levels</p>
        </div>
        <div className="header-actions">
          <button onClick={loadEmployees} className="refresh-btn">
            <RefreshIcon />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18C1.64538 18.3024 1.55299 18.6453 1.55299 18.9945C1.55299 19.3437 1.64538 19.6866 1.82 19.989C1.99463 20.2914 2.24422 20.5421 2.54469 20.7148C2.84516 20.8875 3.18534 20.9759 3.53 21H20.47C20.8147 20.9759 21.1548 20.8875 21.4553 20.7148C21.7558 20.5421 22.0054 20.2914 22.18 19.989C22.3546 19.6866 22.447 19.3437 22.447 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5322 3.56631 13.2805 3.32312 12.9812 3.15447C12.6819 2.98581 12.3438 2.89725 12 2.89725C11.6562 2.89725 11.3181 2.98581 11.0188 3.15447C10.7195 3.32312 10.4678 3.56631 10.29 3.86V3.86Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 9V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div className="employee-stats">
        <div className="employee-stat-card">
          <div className="stat-icon-wrapper total">
            <SettingsIcon />
          </div>
          <div className="stat-content">
            <h3>Total Employees</h3>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="employee-stat-card">
          <div className="stat-icon-wrapper admin">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Administrators</h3>
            <p className="stat-value">{stats.admins}</p>
          </div>
        </div>
        <div className="employee-stat-card">
          <div className="stat-icon-wrapper cashier">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Cashiers</h3>
            <p className="stat-value">{stats.cashiers}</p>
          </div>
        </div>
      </div>

      <div className="employee-filters">
        <div className="filter-group">
          <div className="search-input-wrapper">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search employees by name or username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
        <div className="filter-group">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Cashier">Cashier</option>
          </select>
        </div>
      </div>

      <div className="employee-table-container">
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" opacity="0.3">
              <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p>No employees found</p>
            <p className="empty-subtitle">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="employee-grid">
            {filteredEmployees.map(employee => (
              <div key={employee.employeeId} className="employee-card">
                <div className="employee-card-header">
                  <div className="employee-avatar">
                    {(employee.firstName?.charAt(0) || '')}{(employee.lastName?.charAt(0) || '') || 'E'}
                  </div>
                  <div className={`role-badge ${employee.position?.toLowerCase()}`}>
                    {employee.position}
                  </div>
                </div>
                <div className="employee-card-body">
                  <h3 className="employee-name">
                    {employee.firstName} {employee.lastName}
                  </h3>
                  <p className="employee-username">@{employee.username}</p>
                  <div className="employee-details">
                    <div className="detail-item">
                      <span className="detail-label">Employee ID</span>
                      <span className="detail-value">#{employee.employeeId}</span>
                    </div>
                    {employee.createdAt && (
                      <div className="detail-item">
                        <span className="detail-label">Joined</span>
                        <span className="detail-value">
                          {new Date(employee.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="employee-card-footer">
                  <button 
                    className="view-details-btn"
                    onClick={() => setSelectedEmployee(employee)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedEmployee && (
        <div className="modal-overlay" onClick={() => setSelectedEmployee(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Employee Details</h2>
              <button className="modal-close" onClick={() => setSelectedEmployee(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">Full Name</span>
                  <span className="detail-value">
                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Username</span>
                  <span className="detail-value">@{selectedEmployee.username}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Role</span>
                  <span className={`role-badge ${selectedEmployee.position?.toLowerCase()}`}>
                    {selectedEmployee.position}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Employee ID</span>
                  <span className="detail-value">#{selectedEmployee.employeeId}</span>
                </div>
                {selectedEmployee.createdAt && (
                  <div className="detail-row">
                    <span className="detail-label">Date Joined</span>
                    <span className="detail-value">
                      {new Date(selectedEmployee.createdAt).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-button" onClick={() => setSelectedEmployee(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagement;


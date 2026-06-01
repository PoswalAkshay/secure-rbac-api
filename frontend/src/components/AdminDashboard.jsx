import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AiOutlineLogout, AiOutlineUser, AiOutlineDelete } from 'react-icons/ai';
import { FiUsers, FiBarChart2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

const API_URL = 'http://localhost:5000/api/v1';

export const AdminDashboard = ({ onLogout }) => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('token');
  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/stats/overview`, axiosConfig);
      setStats(response.data.stats);
    } catch (err) {
      toast.error('Failed to fetch statistics');
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/users`, axiosConfig);
      setUsers(response.data.users);
    } catch (err) {
      toast.error('Failed to fetch users');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this user and all their tasks?')) return;

    try {
      setLoading(true);
      await axios.delete(`${API_URL}/admin/users/${userId}`, axiosConfig);
      toast.success('User deleted successfully');
      fetchUsers();
      setSelectedUser(null);
    } catch (err) {
      toast.error('Failed to delete user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <nav className="admin-navbar">
        <div className="nav-left">
          <h1>⚙️ Admin Panel</h1>
        </div>
        <div className="nav-right">
          <button onClick={onLogout} className="logout-btn">
            <AiOutlineLogout /> Logout
          </button>
        </div>
      </nav>

      <div className="admin-content">
        {/* Sidebar */}
        <div className="admin-sidebar">
          <div className="tab-button" onClick={() => setActiveTab('overview')} className={activeTab === 'overview' ? 'active' : ''}>
            <FiBarChart2 /> Overview
          </div>
          <div className="tab-button" onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>
            <FiUsers /> Users
          </div>
        </div>

        {/* Main Content */}
        <div className="admin-main">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <h2>📊 System Overview</h2>

              {stats && (
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                      <div className="stat-label">Total Users</div>
                      <div className="stat-value">{stats.totalUsers}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📋</div>
                    <div className="stat-info">
                      <div className="stat-label">Total Tasks</div>
                      <div className="stat-value">{stats.totalTasks}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                      <div className="stat-label">Completed</div>
                      <div className="stat-value">{stats.completedTasks}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-info">
                      <div className="stat-label">Pending</div>
                      <div className="stat-value">{stats.pendingTasks}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">🚀</div>
                    <div className="stat-info">
                      <div className="stat-label">In Progress</div>
                      <div className="stat-value">{stats.inProgressTasks}</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="charts-grid">
                <div className="chart-card">
                  <h3>📊 By Category</h3>
                  <div className="category-list">
                    {stats?.categoryCounts && Object.entries(stats.categoryCounts).map(([category, count]) => (
                      <div key={category} className="category-item">
                        <span className="category-name">{category}</span>
                        <span className="category-count">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="chart-card">
                  <h3>⚡ By Priority</h3>
                  <div className="priority-list">
                    {stats?.priorityCounts && Object.entries(stats.priorityCounts).map(([priority, count]) => (
                      <div key={priority} className="priority-item">
                        <span className="priority-name">{priority}</span>
                        <span className="priority-count">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="users-section">
              <h2>👥 User Management</h2>

              <div className="users-layout">
                <div className="users-list">
                  {users.length === 0 ? (
                    <p className="no-users">No users found</p>
                  ) : (
                    users.map(user => (
                      <div
                        key={user._id}
                        className={`user-item ${selectedUser?._id === user._id ? 'active' : ''}`}
                        onClick={() => setSelectedUser(user)}
                      >
                        <div className="user-avatar">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="user-brief">
                          <div className="user-name">{user.name}</div>
                          <div className="user-email">{user.email}</div>
                        </div>
                        <div className="user-role">
                          {user.role === 'admin' ? '⭐' : '👤'}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {selectedUser && (
                  <div className="user-details">
                    <div className="user-detail-header">
                      <div className="user-detail-avatar">
                        {selectedUser.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-detail-info">
                        <h3>{selectedUser.name}</h3>
                        <p>{selectedUser.email}</p>
                        <span className="role-badge">
                          {selectedUser.role === 'admin' ? '⭐ Admin' : '👤 User'}
                        </span>
                      </div>
                    </div>

                    <div className="user-stats">
                      <div className="user-stat">
                        <span className="stat-icon">📋</span>
                        <div>
                          <div className="stat-label">Total Tasks</div>
                          <div className="stat-val">{selectedUser.totalTasks}</div>
                        </div>
                      </div>
                      <div className="user-stat">
                        <span className="stat-icon">✅</span>
                        <div>
                          <div className="stat-label">Completed</div>
                          <div className="stat-val">{selectedUser.completedTasks}</div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteUser(selectedUser._id)}
                      disabled={loading}
                      className="delete-user-btn"
                    >
                      <AiOutlineDelete /> Delete User
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

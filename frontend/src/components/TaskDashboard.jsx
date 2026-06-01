import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiEdit2, FiTrash2, FiPlus, FiSearch, FiFilter } from 'react-icons/fi';
import { AiOutlineLogout, AiOutlineUser, AiOutlineCheckCircle, AiOutlineHourglass } from 'react-icons/ai';
import { toast } from 'react-toastify';
import './TaskDashboard.css';

const API_URL = 'http://localhost:5000/api/v1';

export const TaskDashboard = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'personal',
    dueDate: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user] = useState(JSON.parse(localStorage.getItem('user')));
  const [showForm, setShowForm] = useState(false);

  // Filters
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const token = localStorage.getItem('token');
  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.priority) params.append('priority', filters.priority);
      if (filters.category) params.append('category', filters.category);

      const response = await axios.get(`${API_URL}/tasks?${params}`, axiosConfig);
      setTasks(response.data.tasks);
    } catch (err) {
      toast.error('Failed to fetch tasks');
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks/stats/summary`, axiosConfig);
      setStats(response.data.stats);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingId) {
        await axios.put(`${API_URL}/tasks/${editingId}`, formData, axiosConfig);
        toast.success('Task updated successfully');
        setEditingId(null);
      } else {
        await axios.post(`${API_URL}/tasks`, formData, axiosConfig);
        toast.success('Task created successfully');
      }
      setFormData({ title: '', description: '', priority: 'medium', category: 'personal', dueDate: '' });
      setShowForm(false);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;

    try {
      await axios.delete(`${API_URL}/tasks/${id}`, axiosConfig);
      toast.success('Task deleted');
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const task = tasks.find(t => t._id === taskId);
      await axios.put(`${API_URL}/tasks/${taskId}`, { ...task, status: newStatus }, axiosConfig);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: '', description: '', priority: 'medium', category: 'personal', dueDate: '' });
    setShowForm(false);
  };

  const resetFilters = () => {
    setFilters({ search: '', status: '', priority: '', category: '' });
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#ff006e';
      case 'medium': return '#00d9ff';
      case 'low': return '#00ffc8';
      default: return '#00ffc8';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      work: '💼',
      personal: '👤',
      shopping: '🛒',
      health: '🏥',
      education: '📚',
      other: '📌'
    };
    return icons[category] || '📌';
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-left">
          <h1>✨ TaskFlow</h1>
        </div>
        <div className="nav-right">
          <span className="user-info">
            <AiOutlineUser /> {user?.name}
          </span>
          <button onClick={onLogout} className="logout-btn">
            <AiOutlineLogout /> Logout
          </button>
        </div>
      </nav>

      {/* Stats Section */}
      {stats && (
        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-label">Total Tasks</div>
              <div className="stat-value">{stats.total}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-label">Completed</div>
              <div className="stat-value">{stats.completed}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <div className="stat-label">Pending</div>
              <div className="stat-value">{stats.pending}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <div className="stat-label">High Priority</div>
              <div className="stat-value">{stats.highPriority}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-label">Completion</div>
              <div className="stat-value">{stats.completionRate}%</div>
            </div>
          </div>
        </div>
      )}

      <div className="dashboard-content">
        {/* Form Section */}
        <div className={`form-section ${showForm ? 'visible' : ''}`}>
          <div className="form-header">
            <h2>{editingId ? '✏️ Edit Task' : '✨ New Task'}</h2>
            {showForm && <button className="close-btn" onClick={handleCancel}>×</button>}
          </div>

          {showForm && (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="What needs to be done?"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Add details..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                ></textarea>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select name="priority" value={formData.priority} onChange={handleChange}>
                    <option value="low">🟢 Low</option>
                    <option value="medium">🔵 Medium</option>
                    <option value="high">🔴 High</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={formData.category} onChange={handleChange}>
                    <option value="work">💼 Work</option>
                    <option value="personal">👤 Personal</option>
                    <option value="shopping">🛒 Shopping</option>
                    <option value="health">🏥 Health</option>
                    <option value="education">📚 Education</option>
                    <option value="other">📌 Other</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-buttons">
                <button type="submit" disabled={loading} className="submit-btn">
                  {loading ? '⏳ Saving...' : (editingId ? '💾 Update Task' : '➕ Create Task')}
                </button>
                <button type="button" onClick={handleCancel} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {!showForm && (
            <button onClick={() => setShowForm(true)} className="create-task-btn">
              <FiPlus /> Create New Task
            </button>
          )}
        </div>

        {/* Tasks Section */}
        <div className="tasks-section">
          <div className="tasks-header">
            <h2>📋 Your Tasks ({tasks.length})</h2>
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FiFilter /> Filters
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="filters-panel">
              <div className="filter-group">
                <input
                  type="text"
                  name="search"
                  placeholder="Search tasks..."
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="search-input"
                />
                <FiSearch className="search-icon" />
              </div>
              <div className="filter-row">
                <select name="status" value={filters.status} onChange={handleFilterChange}>
                  <option value="">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                  <option value="">All Priority</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <select name="category" value={filters.category} onChange={handleFilterChange}>
                  <option value="">All Categories</option>
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="shopping">Shopping</option>
                  <option value="health">Health</option>
                  <option value="education">Education</option>
                  <option value="other">Other</option>
                </select>
                <button onClick={resetFilters} className="reset-filters">Reset</button>
              </div>
            </div>
          )}

          {/* Tasks Grid */}
          {tasks.length === 0 ? (
            <div className="no-tasks">
              <div className="no-tasks-icon">🎯</div>
              <p>No tasks yet. Create one to get started!</p>
            </div>
          ) : (
            <div className="tasks-grid">
              {tasks.map(task => (
                <div key={task._id} className="task-card" data-priority={task.priority}>
                  <div className="task-header">
                    <div className="task-title-section">
                      <span className="task-category-icon">{getCategoryIcon(task.category)}</span>
                      <h3>{task.title}</h3>
                    </div>
                    <div className="task-badges">
                      <span className="priority-badge" style={{ borderColor: getPriorityColor(task.priority) }}>
                        {task.priority}
                      </span>
                    </div>
                  </div>

                  {task.description && (
                    <p className="task-description">{task.description}</p>
                  )}

                  {task.dueDate && (
                    <div className="task-due-date">
                      📅 {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}

                  <div className="task-status">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task._id, e.target.value)}
                      className="status-select"
                    >
                      <option value="pending">⏱️ Pending</option>
                      <option value="in-progress">🚀 In Progress</option>
                      <option value="completed">✅ Completed</option>
                    </select>
                  </div>

                  <div className="task-actions">
                    <button
                      onClick={() => handleEdit(task)}
                      className="edit-btn"
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="delete-btn"
                      title="Delete"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

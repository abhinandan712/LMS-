import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { FaUsers, FaBook, FaChartBar, FaSignOutAlt } from 'react-icons/fa';
import API from '../../api';

function AdminDashboard({ user, setUser }) {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/admin/stats').then(res => setStats(res.data)).catch(console.error);
    API.get('/admin/users').then(res => setUsers(Array.isArray(res.data) ? res.data : [])).catch(console.error);
    API.get('/admin/courses').then(res => setCourses(Array.isArray(res.data) ? res.data : [])).catch(console.error);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      await API.put(`/admin/users/${userId}`, { role: newRole });
      API.get('/admin/users').then(res => setUsers(Array.isArray(res.data) ? res.data : []));
    } catch (err) { console.error(err); }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/admin/users/${userId}`);
      API.get('/admin/users').then(res => setUsers(Array.isArray(res.data) ? res.data : []));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <nav>
          <Link to="/admin"><FaChartBar /> Overview</Link>
          <Link to="/admin/users"><FaUsers /> Users</Link>
          <Link to="/admin/courses"><FaBook /> Courses</Link>
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Admin Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> Logout</button>
          </div>
        </div>

        <Routes>
          <Route path="/" element={
            <div className="stats-grid">
              <div className="stat-card"><h3>Total Users</h3><div className="number">{stats.totalUsers || 0}</div></div>
              <div className="stat-card"><h3>Total Courses</h3><div className="number">{stats.totalCourses || 0}</div></div>
              <div className="stat-card"><h3>Students</h3><div className="number">{stats.totalStudents || 0}</div></div>
              <div className="stat-card"><h3>Instructors</h3><div className="number">{stats.totalInstructors || 0}</div></div>
            </div>
          } />

          <Route path="/users" element={
            <div className="card">
              <h2>Manage Users</h2>
              <div className="table-container">
                <table>
                  <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>
                          <select value={u.role} onChange={(e) => updateUserRole(u._id, e.target.value)}>
                            <option value="student">Student</option>
                            <option value="instructor">Instructor</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td><button onClick={() => deleteUser(u._id)} className="btn btn-danger btn-sm">Delete</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          } />

          <Route path="/courses" element={
            <div className="card">
              <h2>All Courses</h2>
              <div className="table-container">
                <table>
                  <thead><tr><th>Title</th><th>Instructor</th><th>Students</th><th>Status</th></tr></thead>
                  <tbody>
                    {courses.map(course => (
                      <tr key={course._id}>
                        <td>{course.title}</td>
                        <td>{course.instructor?.name}</td>
                        <td>{course.students?.length || 0}</td>
                        <td>
                          <span className={`badge ${course.isPublished ? 'badge-success' : 'badge-warning'}`}>
                            {course.isPublished ? 'Published' : 'Draft'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default AdminDashboard;

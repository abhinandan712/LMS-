import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Landing from './components/Landing/Landing';
import AdminDashboard from './components/Admin/AdminDashboard';
import InstructorDashboard from './components/Instructor/InstructorDashboard';
import StudentDashboard from './components/Student/StudentDashboard';
import CourseDetail from './components/Course/CourseDetail';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      try { setUser(JSON.parse(userData)); } catch { localStorage.clear(); }
    }
  }, []);

  const PrivateRoute = ({ children, role }) => {
    if (!user) return <Navigate to="/login" />;
    if (role && user.role !== role) return <Navigate to={`/${user.role}`} />;
    return children;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route path="/admin/*" element={<PrivateRoute role="admin"><AdminDashboard user={user} setUser={setUser} /></PrivateRoute>} />
        <Route path="/instructor/*" element={<PrivateRoute role="instructor"><InstructorDashboard user={user} setUser={setUser} /></PrivateRoute>} />
        <Route path="/student/*" element={<PrivateRoute role="student"><StudentDashboard user={user} setUser={setUser} /></PrivateRoute>} />
        <Route path="/course/:id" element={<PrivateRoute><CourseDetail user={user} /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;

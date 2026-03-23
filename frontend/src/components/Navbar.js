import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaGraduationCap, FaUser, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <FaGraduationCap /> LMS Platform
        </Link>
        <ul className="nav-menu">
          <li><Link to="/courses">Courses</Link></li>
          {user ? (
            <>
              <li><Link to={`/${user.role}-dashboard`}>Dashboard</Link></li>
              <li><span className="user-name"><FaUser /> {user.name}</span></li>
              <li><button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register" className="register-btn">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

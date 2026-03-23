import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { FaBook, FaChartLine } from 'react-icons/fa';
import './Dashboard.css';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    API.get('/courses/my-courses').then(res => setCourses(res.data));
    API.get('/progress/all').then(res => setProgress(res.data));
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Track your learning progress</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <FaBook className="stat-icon" />
          <div>
            <h3>{courses.length}</h3>
            <p>Enrolled Courses</p>
          </div>
        </div>
        <div className="stat-card">
          <FaChartLine className="stat-icon" />
          <div>
            <h3>{progress.length}</h3>
            <p>In Progress</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>My Courses</h2>
        <div className="courses-list">
          {courses.map(course => (
            <Link to={`/courses/${course._id}`} key={course._id} className="dashboard-course-card">
              <h3>{course.title}</h3>
              <p>Instructor: {course.instructor?.name}</p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress.find(p => p.course._id === course._id)?.progressPercentage || 0}%` }}></div>
              </div>
              <span className="progress-text">{progress.find(p => p.course._id === course._id)?.progressPercentage || 0}% Complete</span>
            </Link>
          ))}
          {courses.length === 0 && (
            <div className="empty-state">
              <p>No courses enrolled yet</p>
              <Link to="/courses" className="btn-primary">Browse Courses</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;

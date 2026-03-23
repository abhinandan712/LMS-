import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>Available Courses</h1>
        <p>Explore our wide range of courses</p>
      </div>
      <div className="courses-grid">
        {courses.map(course => (
          <Link to={`/courses/${course._id}`} key={course._id} className="course-card">
            <div className="course-thumbnail">
              {course.thumbnail ? (
                <img src={`http://localhost:5000${course.thumbnail}`} alt={course.title} />
              ) : (
                <div className="placeholder-thumbnail">{course.title[0]}</div>
              )}
            </div>
            <div className="course-info">
              <h3>{course.title}</h3>
              <p className="course-instructor">By {course.instructor?.name}</p>
              <p className="course-description">{course.description.substring(0, 100)}...</p>
              <div className="course-meta">
                <span className="course-level">{course.level}</span>
                <span className="course-category">{course.category}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Courses;

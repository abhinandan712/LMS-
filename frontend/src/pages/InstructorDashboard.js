import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { FaBook, FaUsers, FaPlus } from 'react-icons/fa';
import './Dashboard.css';

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', level: 'beginner', isPublished: false
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = () => {
    API.get('/courses/my-courses').then(res => setCourses(res.data));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/courses', formData);
      setShowForm(false);
      setFormData({ title: '', description: '', category: '', level: 'beginner', isPublished: false });
      loadCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create course');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      await API.delete(`/courses/${id}`);
      loadCourses();
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Instructor Dashboard</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          <FaPlus /> Create Course
        </button>
      </div>

      {showForm && (
        <div className="form-modal">
          <div className="form-card">
            <h2>Create New Course</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input type="text" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Level</label>
                <select value={formData.level} onChange={(e) => setFormData({...formData, level: e.target.value})}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  <input type="checkbox" checked={formData.isPublished} onChange={(e) => setFormData({...formData, isPublished: e.target.checked})} />
                  Publish Course
                </label>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-primary">Create</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="dashboard-stats">
        <div className="stat-card">
          <FaBook className="stat-icon" />
          <div>
            <h3>{courses.length}</h3>
            <p>My Courses</p>
          </div>
        </div>
        <div className="stat-card">
          <FaUsers className="stat-icon" />
          <div>
            <h3>{courses.reduce((sum, c) => sum + (c.students?.length || 0), 0)}</h3>
            <p>Total Students</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>My Courses</h2>
        <div className="courses-list">
          {courses.map(course => (
            <div key={course._id} className="dashboard-course-card">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-stats-inline">
                <span>{course.students?.length || 0} students</span>
                <span>{course.lessons?.length || 0} lessons</span>
                <span className={course.isPublished ? 'published' : 'draft'}>
                  {course.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="card-actions">
                <Link to={`/instructor/course/${course._id}`} className="btn-edit">Manage</Link>
                <button onClick={() => handleDelete(course._id)} className="btn-delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;

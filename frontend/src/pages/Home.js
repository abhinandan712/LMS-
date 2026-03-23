import React from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaVideo, FaChartLine, FaUsers } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to LMS Platform</h1>
          <p>Learn, Teach, and Grow with our comprehensive Learning Management System</p>
          <div className="hero-buttons">
            <Link to="/courses" className="btn-hero">Browse Courses</Link>
            <Link to="/register" className="btn-hero-outline">Get Started</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Our LMS?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <FaBook className="feature-icon" />
            <h3>Rich Content</h3>
            <p>Access diverse courses with video lessons and quizzes</p>
          </div>
          <div className="feature-card">
            <FaVideo className="feature-icon" />
            <h3>Video Learning</h3>
            <p>High-quality video lessons from expert instructors</p>
          </div>
          <div className="feature-card">
            <FaChartLine className="feature-icon" />
            <h3>Track Progress</h3>
            <p>Monitor your learning journey with detailed analytics</p>
          </div>
          <div className="feature-card">
            <FaUsers className="feature-icon" />
            <h3>Expert Instructors</h3>
            <p>Learn from industry professionals and educators</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

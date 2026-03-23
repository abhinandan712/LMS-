import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaUsers, FaBook, FaStar, FaPlay, FaChalkboardTeacher, FaCertificate, FaMobile } from 'react-icons/fa';
import API from '../../api';

function Landing({ user }) {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({ students: 0, courses: 0, instructors: 0 });

  useEffect(() => {
    API.get('/courses').then(res => setCourses((Array.isArray(res.data) ? res.data : []).slice(0, 6))).catch(() => {});
    API.get('/admin/stats').then(res => setStats({
      students: res.data.totalStudents || 0,
      courses: res.data.totalCourses || 0,
      instructors: res.data.totalInstructors || 0
    })).catch(() => {});
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', background: '#fff' }}>
      {/* Navbar */}
      <nav style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64, position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white', fontWeight: 700, fontSize: 22 }}>
          <FaGraduationCap /> LearnHub
        </div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <button onClick={() => scrollTo('courses-section')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: 15 }}>Courses</button>
          {user ? (
            <button onClick={() => navigate(`/${user.role}`)} style={{ background: 'white', color: '#667eea', border: 'none', padding: '8px 20px', borderRadius: 20, fontWeight: 700, cursor: 'pointer' }}>Dashboard</button>
          ) : (
            <>
              <button onClick={() => navigate('/login')} style={{ background: 'none', border: '2px solid white', color: 'white', padding: '7px 18px', borderRadius: 20, cursor: 'pointer', fontWeight: 600 }}>Login</button>
              <button onClick={() => navigate('/register')} style={{ background: 'white', color: '#667eea', border: 'none', padding: '8px 20px', borderRadius: 20, fontWeight: 700, cursor: 'pointer' }}>Get Started</button>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg,#667eea 0%,#764ba2 100%)', color: 'white', padding: '100px 40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 52, fontWeight: 800, marginBottom: 20, lineHeight: 1.2 }}>Learn Without Limits</h1>
        <p style={{ fontSize: 20, opacity: 0.9, maxWidth: 600, margin: '0 auto 40px' }}>
          Access world-class courses, expert instructors, and track your progress — all in one place.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/register')} style={{ background: 'white', color: '#667eea', border: 'none', padding: '16px 36px', borderRadius: 30, fontSize: 17, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
            Start Learning Free
          </button>
          <button onClick={() => scrollTo('courses-section')} style={{ background: 'transparent', color: 'white', border: '2px solid white', padding: '16px 36px', borderRadius: 30, fontSize: 17, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FaPlay /> Browse Courses
          </button>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#2c3e50', padding: '40px', display: 'flex', justifyContent: 'center', gap: 80, flexWrap: 'wrap' }}>
        {[
          { icon: <FaUsers />, value: stats.students + '+', label: 'Students' },
          { icon: <FaBook />, value: stats.courses + '+', label: 'Courses' },
          { icon: <FaChalkboardTeacher />, value: stats.instructors + '+', label: 'Instructors' },
          { icon: <FaStar />, value: '4.8', label: 'Avg Rating' }
        ].map((s, i) => (
          <div key={i} style={{ textAlign: 'center', color: 'white' }}>
            <div style={{ fontSize: 28, color: '#667eea', marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 36, fontWeight: 800 }}>{s.value}</div>
            <div style={{ opacity: 0.7, fontSize: 14 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={{ padding: '80px 40px', background: '#f8f9fa' }}>
        <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 700, marginBottom: 50, color: '#2c3e50' }}>Why Choose LearnHub?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 30, maxWidth: 1100, margin: '0 auto' }}>
          {[
            { icon: <FaPlay style={{ fontSize: 32, color: '#667eea' }} />, title: 'Video Lessons', desc: 'High-quality video content from expert instructors you can watch anytime.' },
            { icon: <FaCertificate style={{ fontSize: 32, color: '#667eea' }} />, title: 'Certificates', desc: 'Earn certificates upon course completion to showcase your skills.' },
            { icon: <FaStar style={{ fontSize: 32, color: '#667eea' }} />, title: 'Quizzes & Tests', desc: 'Reinforce learning with interactive quizzes and instant feedback.' },
            { icon: <FaMobile style={{ fontSize: 32, color: '#667eea' }} />, title: 'Learn Anywhere', desc: 'Fully responsive — learn on desktop, tablet, or mobile.' }
          ].map((f, i) => (
            <div key={i} style={{ background: 'white', padding: 30, borderRadius: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.07)', textAlign: 'center', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ marginBottom: 10, color: '#2c3e50' }}>{f.title}</h3>
              <p style={{ color: '#666', lineHeight: 1.6, fontSize: 14 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section id="courses-section" style={{ padding: '80px 40px' }}>
        <h2 style={{ textAlign: 'center', fontSize: 36, fontWeight: 700, marginBottom: 10, color: '#2c3e50' }}>Featured Courses</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: 50 }}>Explore our most popular courses</p>
        {courses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <p style={{ color: '#999', fontSize: 18 }}>No courses published yet.</p>
            <button onClick={() => navigate('/register')} style={{ marginTop: 20, background: '#667eea', color: 'white', border: 'none', padding: '12px 28px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>
              Become an Instructor
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 28, maxWidth: 1100, margin: '0 auto' }}>
            {courses.map(course => (
              <div key={course._id} onClick={() => navigate(user ? `/course/${course._id}` : '/register')}
                style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', cursor: 'pointer', transition: 'transform 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ height: 160, background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, color: 'white' }}>
                  <FaBook />
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                    <span style={{ background: '#f0f4ff', color: '#667eea', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{course.level}</span>
                    <span style={{ background: '#f0f4ff', color: '#667eea', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{course.category}</span>
                  </div>
                  <h3 style={{ marginBottom: 8, color: '#2c3e50', fontSize: 16 }}>{course.title}</h3>
                  <p style={{ color: '#888', fontSize: 13, marginBottom: 12, lineHeight: 1.5 }}>{course.description?.substring(0, 80)}...</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: 12 }}>
                    <span style={{ color: '#666', fontSize: 13 }}>By {course.instructor?.name}</span>
                    <span style={{ color: '#667eea', fontWeight: 700 }}>{course.price === 0 ? 'Free' : `$${course.price}`}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button onClick={() => navigate(user ? `/${user.role}` : '/register')} style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', border: 'none', padding: '14px 36px', borderRadius: 30, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
            View All Courses
          </button>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)', padding: '80px 40px', textAlign: 'center', color: 'white' }}>
        <h2 style={{ fontSize: 40, fontWeight: 800, marginBottom: 16 }}>Ready to Start Learning?</h2>
        <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 36 }}>Join thousands of students already learning on LearnHub</p>
        <button onClick={() => navigate('/register')} style={{ background: 'white', color: '#667eea', border: 'none', padding: '16px 40px', borderRadius: 30, fontSize: 18, fontWeight: 700, cursor: 'pointer' }}>
          Join for Free
        </button>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1a1a2e', color: '#aaa', padding: '30px 40px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: 'white', fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
          <FaGraduationCap /> LearnHub
        </div>
        <p style={{ fontSize: 14 }}>© 2024 LearnHub. Built for modern education.</p>
      </footer>
    </div>
  );
}

export default Landing;

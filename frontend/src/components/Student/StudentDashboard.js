import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaChartLine, FaSignOutAlt, FaPlay, FaSearch, FaUser, FaBell, FaGraduationCap } from 'react-icons/fa';
import API from '../../api';

function StudentDashboard({ user, setUser }) {
  const [courses, setCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [progress, setProgress] = useState([]);
  const [activeTab, setActiveTab] = useState('browse');
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Welcome to LearnHub! Start exploring courses.', read: false },
    { id: 2, text: 'New courses added this week!', read: false }
  ]);
  const [showNotif, setShowNotif] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user.name, email: user.email });
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/courses').then(res => {
      const data = Array.isArray(res.data) ? res.data : [];
      setAllCourses(data);
      setCourses(data);
      const cats = [...new Set(data.map(c => c.category).filter(Boolean))];
      setCategories(cats);
    }).catch(console.error);
    API.get('/progress/student').then(res => setProgress(Array.isArray(res.data) ? res.data : [])).catch(console.error);
  }, []);

  useEffect(() => {
    let filtered = allCourses;
    if (search) filtered = filtered.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.description?.toLowerCase().includes(search.toLowerCase()));
    if (filterLevel) filtered = filtered.filter(c => c.level === filterLevel);
    if (filterCategory) filtered = filtered.filter(c => c.category === filterCategory);
    setCourses(filtered);
  }, [search, filterLevel, filterCategory, allCourses]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const enrollCourse = async (e, courseId) => {
    e.stopPropagation();
    try {
      await API.post(`/courses/${courseId}/enroll`);
      setNotifications(n => [{ id: Date.now(), text: 'Successfully enrolled in course!', read: false }, ...n]);
      API.get('/progress/student').then(res => setProgress(Array.isArray(res.data) ? res.data : []));
      alert('Enrolled successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed');
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const enrolledIds = progress.map(p => p.course?._id);

  const Tab = ({ id, icon, label }) => (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); setActiveTab(id); }}
      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: 'white', textDecoration: 'none', borderRadius: 6, marginBottom: 8, background: activeTab === id ? 'rgba(255,255,255,0.15)' : 'transparent', transition: 'background 0.2s' }}>
      {icon} {label}
    </a>
  );

  return (
    <div className="dashboard">
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 30, paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <FaGraduationCap style={{ fontSize: 24, color: '#667eea' }} />
          <span style={{ fontWeight: 700, fontSize: 18 }}>LearnHub</span>
        </div>
        <nav>
          <Tab id="browse" icon={<FaBook />} label="Browse Courses" />
          <Tab id="progress" icon={<FaChartLine />} label="My Progress" />
          <Tab id="profile" icon={<FaUser />} label="Profile" />
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1 style={{ fontSize: 22 }}>
            {activeTab === 'browse' && 'Browse Courses'}
            {activeTab === 'progress' && 'My Progress'}
            {activeTab === 'profile' && 'My Profile'}
          </h1>
          <div className="user-info">
            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => setShowNotif(!showNotif)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#667eea', position: 'relative' }}>
                <FaBell />
                {unreadCount > 0 && <span style={{ position: 'absolute', top: -6, right: -6, background: '#e74c3c', color: 'white', borderRadius: '50%', width: 18, height: 18, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unreadCount}</span>}
              </button>
              {showNotif && (
                <div style={{ position: 'absolute', right: 0, top: 36, background: 'white', borderRadius: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', width: 300, zIndex: 200 }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid #eee', fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
                    Notifications
                    <button onClick={() => { setNotifications(n => n.map(x => ({ ...x, read: true }))); }} style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', fontSize: 12 }}>Mark all read</button>
                  </div>
                  {notifications.map(n => (
                    <div key={n.id} style={{ padding: '12px 16px', borderBottom: '1px solid #f5f5f5', background: n.read ? 'white' : '#f0f4ff', fontSize: 13 }}>{n.text}</div>
                  ))}
                </div>
              )}
            </div>
            <span style={{ fontWeight: 600 }}>👋 {user.name}</span>
            <button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> Logout</button>
          </div>
        </div>

        {/* Browse Tab */}
        {activeTab === 'browse' && (
          <div>
            {/* Search & Filter */}
            <div style={{ background: 'white', padding: 20, borderRadius: 12, marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
                <FaSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." style={{ width: '100%', padding: '10px 10px 10px 36px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14 }} />
              </div>
              <select value={filterLevel} onChange={e => setFilterLevel(e.target.value)} style={{ padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14 }}>
                <option value="">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
              <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: '10px 14px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14 }}>
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {(search || filterLevel || filterCategory) && (
                <button onClick={() => { setSearch(''); setFilterLevel(''); setFilterCategory(''); }} style={{ padding: '10px 16px', background: '#f0f0f0', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13 }}>Clear</button>
              )}
            </div>

            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h2>Available Courses <span style={{ fontSize: 14, color: '#999', fontWeight: 400 }}>({courses.length} found)</span></h2>
              </div>
              {courses.length === 0 && <p style={{ color: '#999', textAlign: 'center', padding: 40 }}>No courses match your search.</p>}
              <div className="course-grid">
                {courses.map(course => (
                  <div key={course._id} className="course-card" onClick={() => navigate(`/course/${course._id}`)}>
                    <div className="course-thumbnail"><FaBook /></div>
                    <div className="course-content">
                      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                        <span className="badge badge-success">{course.level}</span>
                        <span className="badge" style={{ background: '#f0f4ff', color: '#667eea' }}>{course.category}</span>
                      </div>
                      <h3>{course.title}</h3>
                      <p>{course.description?.substring(0, 80)}...</p>
                      <div className="course-meta">
                        <span>By {course.instructor?.name}</span>
                        <span>{course.lessons?.length || 0} lessons</span>
                      </div>
                      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                        {enrolledIds.includes(course._id) ? (
                          <button className="btn btn-success btn-sm" onClick={e => { e.stopPropagation(); navigate(`/course/${course._id}`); }}>Continue</button>
                        ) : (
                          <button className="btn btn-primary btn-sm" onClick={e => enrollCourse(e, course._id)}>Enroll Free</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div>
            <div className="stats-grid">
              <div className="stat-card"><h3>Enrolled</h3><div className="number">{progress.length}</div></div>
              <div className="stat-card"><h3>Completed</h3><div className="number">{progress.filter(p => p.progressPercentage >= 100).length}</div></div>
              <div className="stat-card"><h3>In Progress</h3><div className="number">{progress.filter(p => p.progressPercentage > 0 && p.progressPercentage < 100).length}</div></div>
            </div>
            <div className="card">
              <h2>My Learning Progress</h2>
              {progress.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 40 }}>
                  <p style={{ color: '#999', marginBottom: 16 }}>No enrolled courses yet.</p>
                  <button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => setActiveTab('browse')}>Browse Courses</button>
                </div>
              ) : (
                <div className="course-grid">
                  {progress.map(p => (
                    <div key={p._id} className="course-card" onClick={() => navigate(`/course/${p.course._id}`)} style={{ cursor: 'pointer' }}>
                      <div className="course-thumbnail" style={{ background: p.progressPercentage >= 100 ? 'linear-gradient(135deg,#28a745,#20c997)' : 'linear-gradient(135deg,#667eea,#764ba2)' }}>
                        {p.progressPercentage >= 100 ? '🎓' : <FaPlay />}
                      </div>
                      <div className="course-content">
                        <h3>{p.course.title}</h3>
                        <div className="progress-bar"><div className="progress-fill" style={{ width: `${p.progressPercentage}%` }}></div></div>
                        <div className="course-meta">
                          <span>{Math.round(p.progressPercentage)}% Complete</span>
                          <span>{p.completedLessons?.length || 0} lessons done</span>
                        </div>
                        {p.progressPercentage >= 100 && (
                          <div style={{ marginTop: 10, background: '#d4edda', color: '#155724', padding: '6px 12px', borderRadius: 6, fontSize: 13, textAlign: 'center' }}>
                            🎉 Course Completed!
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="card" style={{ maxWidth: 500 }}>
            <h2>My Profile</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30, padding: 20, background: '#f8f9fa', borderRadius: 12 }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'linear-gradient(135deg,#667eea,#764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 28, fontWeight: 700 }}>
                {user.name[0].toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{user.name}</div>
                <div style={{ color: '#666', fontSize: 14 }}>{user.email}</div>
                <span className="badge badge-success" style={{ marginTop: 6 }}>{user.role}</span>
              </div>
            </div>
            <div className="form-group"><label>Name</label><input type="text" value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} /></div>
            <div className="form-group"><label>Email</label><input type="email" value={profileForm.email} onChange={e => setProfileForm({ ...profileForm, email: e.target.value })} /></div>
            <div style={{ marginTop: 10, padding: 16, background: '#f0f4ff', borderRadius: 8 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Learning Stats</div>
              <div style={{ display: 'flex', gap: 20, fontSize: 14, color: '#555' }}>
                <span>📚 {progress.length} courses enrolled</span>
                <span>✅ {progress.filter(p => p.progressPercentage >= 100).length} completed</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;

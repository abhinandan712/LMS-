import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaPlus, FaSignOutAlt, FaVideo } from 'react-icons/fa';
import API from '../../api';

function InstructorDashboard({ user, setUser }) {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({ title: '', description: '', category: '', level: 'beginner', price: 0 });
  const [lessonForm, setLessonForm] = useState({ title: '', description: '', videoUrl: '', duration: '', order: 1 });
  const [quizForm, setQuizForm] = useState({ title: '', passingScore: 70, questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0, points: 1 }] });
  const navigate = useNavigate();

  useEffect(() => { fetchCourses(); }, []);

  const fetchCourses = () => {
    API.get('/courses/instructor').then(res => setCourses(Array.isArray(res.data) ? res.data : [])).catch(console.error);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const createCourse = async (e) => {
    e.preventDefault();
    try {
      await API.post('/courses', courseForm);
      setShowModal(false);
      setCourseForm({ title: '', description: '', category: '', level: 'beginner', price: 0 });
      fetchCourses();
    } catch (err) { alert(err.response?.data?.message || 'Failed to create course'); }
  };

  const createLesson = async (e) => {
    e.preventDefault();
    try {
      await API.post('/lessons', { ...lessonForm, course: selectedCourse });
      setShowLessonModal(false);
      setLessonForm({ title: '', description: '', videoUrl: '', duration: '', order: 1 });
      fetchCourses();
    } catch (err) { alert(err.response?.data?.message || 'Failed to add lesson'); }
  };

  const createQuiz = async (e) => {
    e.preventDefault();
    try {
      await API.post('/quizzes', { ...quizForm, course: selectedCourse });
      setShowQuizModal(false);
      setQuizForm({ title: '', passingScore: 70, questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0, points: 1 }] });
      fetchCourses();
    } catch (err) { alert(err.response?.data?.message || 'Failed to create quiz'); }
  };

  const togglePublish = async (courseId, isPublished) => {
    try {
      await API.put(`/courses/${courseId}`, { isPublished: !isPublished });
      fetchCourses();
    } catch (err) { console.error(err); }
  };

  const addQuestion = () => {
    setQuizForm({ ...quizForm, questions: [...quizForm.questions, { question: '', options: ['', '', '', ''], correctAnswer: 0, points: 1 }] });
  };

  const updateQuestion = (qi, field, value) => {
    const questions = [...quizForm.questions];
    questions[qi] = { ...questions[qi], [field]: value };
    setQuizForm({ ...quizForm, questions });
  };

  const updateOption = (qi, oi, value) => {
    const questions = [...quizForm.questions];
    questions[qi].options[oi] = value;
    setQuizForm({ ...quizForm, questions });
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Instructor</h2>
        <nav>
          <a href="#courses"><FaBook /> My Courses</a>
          <a href="#create" onClick={(e) => { e.preventDefault(); setShowModal(true); }}><FaPlus /> Create Course</a>
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Instructor Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn"><FaSignOutAlt /> Logout</button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><h3>Total Courses</h3><div className="number">{courses.length}</div></div>
          <div className="stat-card"><h3>Total Students</h3><div className="number">{courses.reduce((s, c) => s + (c.students?.length || 0), 0)}</div></div>
          <div className="stat-card"><h3>Published</h3><div className="number">{courses.filter(c => c.isPublished).length}</div></div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>My Courses</h2>
            <button onClick={() => setShowModal(true)} className="btn btn-primary" style={{ width: 'auto' }}><FaPlus /> New Course</button>
          </div>
          {courses.length === 0 && <p style={{ color: '#666' }}>No courses yet. Create your first course!</p>}
          <div className="course-grid">
            {courses.map(course => (
              <div key={course._id} className="course-card">
                <div className="course-thumbnail"><FaBook /></div>
                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="course-meta">
                    <span>{course.lessons?.length || 0} Lessons</span>
                    <span className={`badge ${course.isPublished ? 'badge-success' : 'badge-warning'}`}>
                      {course.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <div style={{ marginTop: '15px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button onClick={() => { setSelectedCourse(course._id); setShowLessonModal(true); }} className="btn btn-secondary btn-sm"><FaVideo /> Add Lesson</button>
                    <button onClick={() => { setSelectedCourse(course._id); setShowQuizModal(true); }} className="btn btn-secondary btn-sm">+ Quiz</button>
                    <button onClick={() => togglePublish(course._id, course.isPublished)} className="btn btn-success btn-sm">
                      {course.isPublished ? 'Unpublish' : 'Publish'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h2>Create New Course</h2>
              <form onSubmit={createCourse}>
                <div className="form-group"><label>Title</label><input type="text" value={courseForm.title} onChange={e => setCourseForm({ ...courseForm, title: e.target.value })} required /></div>
                <div className="form-group"><label>Description</label><textarea value={courseForm.description} onChange={e => setCourseForm({ ...courseForm, description: e.target.value })} required /></div>
                <div className="form-group"><label>Category</label><input type="text" value={courseForm.category} onChange={e => setCourseForm({ ...courseForm, category: e.target.value })} required /></div>
                <div className="form-group"><label>Level</label>
                  <select value={courseForm.level} onChange={e => setCourseForm({ ...courseForm, level: e.target.value })}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div className="form-group"><label>Price ($)</label><input type="number" value={courseForm.price} onChange={e => setCourseForm({ ...courseForm, price: e.target.value })} /></div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Create</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showLessonModal && (
          <div className="modal-overlay" onClick={() => setShowLessonModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h2>Add Lesson</h2>
              <form onSubmit={createLesson}>
                <div className="form-group"><label>Title</label><input type="text" value={lessonForm.title} onChange={e => setLessonForm({ ...lessonForm, title: e.target.value })} required /></div>
                <div className="form-group"><label>Description</label><textarea value={lessonForm.description} onChange={e => setLessonForm({ ...lessonForm, description: e.target.value })} /></div>
                <div className="form-group"><label>Video URL</label><input type="text" placeholder="https://..." value={lessonForm.videoUrl} onChange={e => setLessonForm({ ...lessonForm, videoUrl: e.target.value })} required /></div>
                <div className="form-group"><label>Duration (mins)</label><input type="number" value={lessonForm.duration} onChange={e => setLessonForm({ ...lessonForm, duration: e.target.value })} /></div>
                <div className="form-group"><label>Order</label><input type="number" value={lessonForm.order} onChange={e => setLessonForm({ ...lessonForm, order: e.target.value })} /></div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowLessonModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Add Lesson</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showQuizModal && (
          <div className="modal-overlay" onClick={() => setShowQuizModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <h2>Create Quiz</h2>
              <form onSubmit={createQuiz}>
                <div className="form-group"><label>Quiz Title</label><input type="text" value={quizForm.title} onChange={e => setQuizForm({ ...quizForm, title: e.target.value })} required /></div>
                <div className="form-group"><label>Passing Score (%)</label><input type="number" value={quizForm.passingScore} onChange={e => setQuizForm({ ...quizForm, passingScore: Number(e.target.value) })} /></div>
                <h3 style={{ margin: '15px 0 10px' }}>Questions</h3>
                {quizForm.questions.map((q, qi) => (
                  <div key={qi} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
                    <div className="form-group"><label>Question {qi + 1}</label><input type="text" value={q.question} onChange={e => updateQuestion(qi, 'question', e.target.value)} required /></div>
                    {q.options.map((opt, oi) => (
                      <div className="form-group" key={oi}>
                        <label>Option {oi + 1}</label>
                        <input type="text" value={opt} onChange={e => updateOption(qi, oi, e.target.value)} required />
                      </div>
                    ))}
                    <div className="form-group">
                      <label>Correct Answer</label>
                      <select value={q.correctAnswer} onChange={e => updateQuestion(qi, 'correctAnswer', Number(e.target.value))}>
                        {q.options.map((_, oi) => <option key={oi} value={oi}>Option {oi + 1}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
                <button type="button" onClick={addQuestion} className="btn btn-secondary" style={{ marginBottom: '15px' }}>+ Add Question</button>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowQuizModal(false)} className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>Create Quiz</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default InstructorDashboard;

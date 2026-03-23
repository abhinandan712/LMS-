import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/api';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    API.get(`/courses/${id}`)
      .then(res => {
        setCourse(res.data);
        setEnrolled(res.data.students?.includes(user?._id));
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await API.post(`/courses/${id}/enroll`);
      setEnrolled(true);
      alert('Enrolled successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed');
    }
  };

  if (loading) return <div className="loading">Loading course...</div>;
  if (!course) return <div className="loading">Course not found</div>;

  return (
    <div className="course-detail">
      <div className="course-header">
        <h1>{course.title}</h1>
        <p className="instructor">Instructor: {course.instructor?.name}</p>
        <div className="course-badges">
          <span className="badge">{course.level}</span>
          <span className="badge">{course.category}</span>
        </div>
      </div>

      <div className="course-content">
        <div className="course-main">
          <section className="course-section">
            <h2>About This Course</h2>
            <p>{course.description}</p>
          </section>

          <section className="course-section">
            <h2>Lessons ({course.lessons?.length || 0})</h2>
            <div className="lessons-list">
              {course.lessons?.map((lesson, index) => (
                <div key={lesson._id} className="lesson-item">
                  <span className="lesson-number">{index + 1}</span>
                  <span className="lesson-title">{lesson.title}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="course-section">
            <h2>Quizzes ({course.quizzes?.length || 0})</h2>
            <div className="quizzes-list">
              {course.quizzes?.map(quiz => (
                <div key={quiz._id} className="quiz-item">
                  {quiz.title}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="course-sidebar">
          {user?.role === 'student' && !enrolled && (
            <button onClick={handleEnroll} className="enroll-btn">Enroll Now</button>
          )}
          {enrolled && (
            <div className="enrolled-badge">✓ Enrolled</div>
          )}
          <div className="course-stats">
            <div className="stat">
              <strong>{course.students?.length || 0}</strong>
              <span>Students</span>
            </div>
            <div className="stat">
              <strong>{course.lessons?.length || 0}</strong>
              <span>Lessons</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaPlayCircle, FaStar, FaCertificate, FaDownload } from 'react-icons/fa';
import API from '../../api';

function StarRating({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <FaStar key={s} onClick={() => onChange && onChange(s)}
          style={{ fontSize: 22, color: s <= value ? '#f39c12' : '#ddd', cursor: onChange ? 'pointer' : 'default' }} />
      ))}
    </div>
  );
}

function Certificate({ course, user }) {
  const ref = useRef();
  const print = () => {
    const w = window.open('', '_blank');
    w.document.write(`
      <html><head><title>Certificate</title>
      <style>
        body { font-family: Georgia, serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; background: #f5f5f5; }
        .cert { background: white; border: 8px solid #667eea; padding: 60px; text-align: center; max-width: 700px; box-shadow: 0 0 40px rgba(0,0,0,0.1); }
        h1 { color: #667eea; font-size: 42px; margin-bottom: 10px; }
        .name { font-size: 36px; color: #2c3e50; font-weight: bold; margin: 20px 0; border-bottom: 2px solid #667eea; padding-bottom: 10px; }
        .course { font-size: 22px; color: #555; margin: 10px 0 30px; }
        .date { color: #999; font-size: 14px; }
        .seal { font-size: 60px; margin: 20px 0; }
      </style></head>
      <body><div class="cert">
        <div class="seal">🎓</div>
        <h1>Certificate of Completion</h1>
        <p style="color:#666">This certifies that</p>
        <div class="name">${user.name}</div>
        <p style="color:#666">has successfully completed</p>
        <div class="course">${course.title}</div>
        <p class="date">Issued on ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p style="color:#667eea;font-weight:bold;margin-top:20px">LearnHub</p>
      </div></body></html>
    `);
    w.document.close();
    w.print();
  };
  return (
    <div ref={ref} style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)', borderRadius: 12, padding: 24, color: 'white', textAlign: 'center' }}>
      <FaCertificate style={{ fontSize: 40, marginBottom: 10 }} />
      <h3 style={{ marginBottom: 8 }}>🎉 Course Completed!</h3>
      <p style={{ opacity: 0.9, marginBottom: 16, fontSize: 14 }}>Congratulations! You've earned a certificate.</p>
      <button onClick={print} style={{ background: 'white', color: '#667eea', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, margin: '0 auto' }}>
        <FaDownload /> Download Certificate
      </button>
    </div>
  );
}

function CourseDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [myRating, setMyRating] = useState(0);
  const [myComment, setMyComment] = useState('');
  const [activeTab, setActiveTab] = useState('lessons');

  useEffect(() => {
    API.get(`/courses/${id}`).then(res => {
      const c = res.data;
      setCourse(c);
      if (c.lessons?.length > 0) setSelectedLesson(c.lessons[0]);
    }).catch(console.error);
    if (user?.role === 'student') {
      API.get(`/progress/${id}`).then(res => setProgress(res.data)).catch(console.error);
    }
    API.get(`/reviews/${id}`).then(res => {
      setReviews(res.data.reviews || []);
      setAvgRating(res.data.averageRating || 0);
    }).catch(console.error);
  }, [id, user]);

  const markComplete = async (lessonId) => {
    try {
      const res = await API.post(`/progress/${id}/lesson/${lessonId}`);
      setProgress(res.data);
    } catch (err) { console.error(err); }
  };

  const loadQuiz = async (quizId) => {
    try {
      const res = await API.get(`/quizzes/${quizId}`);
      setQuiz(res.data);
      setShowQuiz(true);
      setAnswers({});
      setQuizResult(null);
    } catch (err) { console.error(err); }
  };

  const submitQuiz = async () => {
    try {
      const res = await API.post(`/quizzes/${quiz._id}/submit`, { answers: Object.values(answers) });
      setQuizResult(res.data);
    } catch (err) { console.error(err); }
  };

  const submitReview = async () => {
    if (!myRating) return alert('Please select a rating');
    try {
      await API.post(`/reviews/${id}`, { rating: myRating, comment: myComment });
      const res = await API.get(`/reviews/${id}`);
      setReviews(res.data.reviews || []);
      setAvgRating(res.data.averageRating || 0);
      alert('Review submitted!');
    } catch (err) { alert(err.response?.data?.message || 'Failed'); }
  };

  const isCompleted = (lessonId) => progress?.completedLessons?.some(l => (l._id || l).toString() === lessonId.toString());
  const courseCompleted = course && progress && progress.progressPercentage >= 100;

  if (!course) return <div style={{ padding: 40, textAlign: 'center', fontSize: 18 }}>Loading...</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)', color: 'white', padding: '20px 30px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaArrowLeft /> Back
        </button>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>{course.title}</h1>
        <p style={{ opacity: 0.9, marginBottom: 12 }}>{course.description}</p>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <span>👨‍🏫 {course.instructor?.name}</span>
          <span>📚 {course.lessons?.length || 0} lessons</span>
          <span>🎯 {course.level}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <FaStar style={{ color: '#f39c12' }} /> {avgRating} ({reviews.length} reviews)
          </div>
          {user?.role === 'student' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '4px 12px', fontSize: 13 }}>
                {Math.round(progress?.progressPercentage || 0)}% complete
              </div>
              <div style={{ width: 120, height: 6, background: 'rgba(255,255,255,0.3)', borderRadius: 3 }}>
                <div style={{ width: `${progress?.progressPercentage || 0}%`, height: '100%', background: 'white', borderRadius: 3 }}></div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24, display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
        {/* Main */}
        <div>
          {/* Certificate */}
          {courseCompleted && user?.role === 'student' && <div style={{ marginBottom: 20 }}><Certificate course={course} user={user} /></div>}

          {/* Video Player */}
          {selectedLesson && !showQuiz && (
            <div className="card">
              <h2 style={{ marginBottom: 12 }}>{selectedLesson.title}</h2>
              {selectedLesson.description && <p style={{ color: '#666', marginBottom: 16 }}>{selectedLesson.description}</p>}
              <div className="video-container">
                <video controls src={selectedLesson.videoUrl} key={selectedLesson._id} />
              </div>
              {user?.role === 'student' && (
                <button onClick={() => markComplete(selectedLesson._id)} className="btn btn-success" style={{ width: 'auto', marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}
                  disabled={isCompleted(selectedLesson._id)}>
                  <FaCheckCircle /> {isCompleted(selectedLesson._id) ? 'Completed ✓' : 'Mark as Complete'}
                </button>
              )}
            </div>
          )}

          {/* Quiz */}
          {showQuiz && quiz && (
            <div className="card">
              <h2 style={{ marginBottom: 20 }}>{quiz.title}</h2>
              {!quizResult ? (
                <>
                  {quiz.questions.map((q, i) => (
                    <div key={i} className="question-card">
                      <h3 style={{ marginBottom: 16 }}>Q{i + 1}: {q.question}</h3>
                      <div className="options">
                        {q.options.map((opt, oi) => (
                          <div key={oi} className={`option ${answers[i] === oi ? 'selected' : ''}`} onClick={() => setAnswers({ ...answers, [i]: oi })}>
                            <span style={{ fontWeight: 600, marginRight: 10, color: '#667eea' }}>{String.fromCharCode(65 + oi)}.</span> {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={submitQuiz} className="btn btn-primary" style={{ width: 'auto' }}>Submit Quiz</button>
                    <button onClick={() => setShowQuiz(false)} className="btn btn-secondary">Cancel</button>
                  </div>
                </>
              ) : (
                <div className={`alert ${quizResult.passed ? 'alert-success' : 'alert-error'}`} style={{ padding: 24 }}>
                  <h3 style={{ marginBottom: 12 }}>{quizResult.passed ? '🎉 Passed!' : '❌ Failed'}</h3>
                  <p>Score: <strong>{Math.round(quizResult.score)}%</strong></p>
                  <p>Points: {quizResult.earnedPoints} / {quizResult.totalPoints}</p>
                  <button onClick={() => setShowQuiz(false)} className="btn btn-primary" style={{ width: 'auto', marginTop: 16 }}>Back to Lessons</button>
                </div>
              )}
            </div>
          )}

          {/* Tabs: Reviews */}
          <div className="card">
            <div style={{ display: 'flex', gap: 0, marginBottom: 20, borderBottom: '2px solid #eee' }}>
              {['reviews'].map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{ padding: '10px 20px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600, color: activeTab === t ? '#667eea' : '#999', borderBottom: activeTab === t ? '2px solid #667eea' : '2px solid transparent', marginBottom: -2 }}>
                  Reviews ({reviews.length})
                </button>
              ))}
            </div>

            {/* Write Review */}
            {user?.role === 'student' && (
              <div style={{ background: '#f8f9fa', padding: 20, borderRadius: 10, marginBottom: 20 }}>
                <h4 style={{ marginBottom: 12 }}>Write a Review</h4>
                <StarRating value={myRating} onChange={setMyRating} />
                <textarea value={myComment} onChange={e => setMyComment(e.target.value)} placeholder="Share your experience..." style={{ width: '100%', marginTop: 12, padding: 12, border: '1px solid #ddd', borderRadius: 8, resize: 'vertical', minHeight: 80, fontSize: 14 }} />
                <button onClick={submitReview} className="btn btn-primary" style={{ width: 'auto', marginTop: 10 }}>Submit Review</button>
              </div>
            )}

            {reviews.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: 20 }}>No reviews yet. Be the first!</p>
            ) : (
              reviews.map(r => (
                <div key={r._id} style={{ padding: '16px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#667eea', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                        {r.user?.name?.[0]?.toUpperCase()}
                      </div>
                      <strong>{r.user?.name}</strong>
                    </div>
                    <StarRating value={r.rating} />
                  </div>
                  {r.comment && <p style={{ color: '#555', fontSize: 14, marginLeft: 46 }}>{r.comment}</p>}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card" style={{ position: 'sticky', top: 20 }}>
            <h3 style={{ marginBottom: 16 }}>Course Content</h3>
            <div style={{ marginBottom: 8, fontSize: 13, color: '#666' }}>
              {course.lessons?.length || 0} lessons · {progress?.completedLessons?.length || 0} completed
            </div>
            <ul className="lesson-list">
              {course.lessons?.map((lesson, i) => (
                <li key={lesson._id} className="lesson-item"
                  onClick={() => { setSelectedLesson(lesson); setShowQuiz(false); }}
                  style={{ cursor: 'pointer', background: selectedLesson?._id === lesson._id ? '#f0f4ff' : '', borderColor: selectedLesson?._id === lesson._id ? '#667eea' : '#eee' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 24, height: 24, borderRadius: '50%', background: isCompleted(lesson._id) ? '#28a745' : '#667eea', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0 }}>
                      {isCompleted(lesson._id) ? '✓' : i + 1}
                    </span>
                    <span style={{ fontSize: 13 }}>{lesson.title}</span>
                  </div>
                  {isCompleted(lesson._id) && <FaCheckCircle style={{ color: '#28a745', flexShrink: 0 }} />}
                </li>
              ))}
            </ul>

            {course.quizzes?.length > 0 && (
              <>
                <h3 style={{ margin: '20px 0 12px' }}>Quizzes</h3>
                <ul className="lesson-list">
                  {course.quizzes.map(q => (
                    <li key={q._id} className="lesson-item" onClick={() => loadQuiz(q._id)} style={{ cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 16 }}>📝</span>
                        <span style={{ fontSize: 13 }}>{q.title}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;

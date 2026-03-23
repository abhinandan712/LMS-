const express = require('express');
const router = express.Router();
const { getStudentProgress, getCourseProgress, markLessonComplete } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.get('/student', protect, getStudentProgress);
router.get('/:courseId', protect, getCourseProgress);
router.post('/:courseId/lesson/:lessonId', protect, markLessonComplete);

module.exports = router;

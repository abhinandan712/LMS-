const express = require('express');
const router = express.Router();
const { createLesson, getLessons, getLesson, updateLesson, deleteLesson } = require('../controllers/lessonController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('instructor', 'admin'), createLesson);
router.get('/course/:courseId', protect, getLessons);
router.get('/:id', protect, getLesson);
router.put('/:id', protect, authorize('instructor', 'admin'), updateLesson);
router.delete('/:id', protect, authorize('instructor', 'admin'), deleteLesson);

module.exports = router;

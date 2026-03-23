const express = require('express');
const router = express.Router();
const { createCourse, getCourses, getCourse, updateCourse, deleteCourse, enrollCourse, getInstructorCourses } = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('instructor', 'admin'), createCourse);
router.get('/', getCourses);
router.get('/instructor', protect, authorize('instructor', 'admin'), getInstructorCourses);
router.get('/:id', getCourse);
router.put('/:id', protect, authorize('instructor', 'admin'), updateCourse);
router.delete('/:id', protect, authorize('instructor', 'admin'), deleteCourse);
router.post('/:id/enroll', protect, authorize('student'), enrollCourse);

module.exports = router;

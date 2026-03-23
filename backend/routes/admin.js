const express = require('express');
const router = express.Router();
const { getStats, getUsers, updateUser, deleteUser, getAllCourses } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', protect, authorize('admin'), getStats);
router.get('/users', protect, authorize('admin'), getUsers);
router.put('/users/:id', protect, authorize('admin'), updateUser);
router.delete('/users/:id', protect, authorize('admin'), deleteUser);
router.get('/courses', protect, authorize('admin'), getAllCourses);

module.exports = router;

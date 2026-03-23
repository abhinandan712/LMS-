const Review = require('../models/Review');
const Course = require('../models/Course');

exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (!course.students.includes(req.user._id)) {
      return res.status(403).json({ message: 'Enroll in course to review' });
    }
    const existing = await Review.findOne({ user: req.user._id, course: req.params.courseId });
    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      await existing.save();
      return res.json(existing);
    }
    const review = await Review.create({ user: req.user._id, course: req.params.courseId, rating, comment });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourseReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ course: req.params.courseId })
      .populate('user', 'name')
      .sort('-createdAt');
    const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0;
    res.json({ reviews, averageRating: avg, totalReviews: reviews.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Progress = require('../models/Progress');
const Course = require('../models/Course');

exports.getStudentProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id })
      .populate('course', 'title thumbnail')
      .sort('-lastAccessed');
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourseProgress = async (req, res) => {
  try {
    const progress = await Progress.findOne({ user: req.user._id, course: req.params.courseId })
      .populate('completedLessons');
    if (!progress) return res.json({ progressPercentage: 0, completedLessons: [], quizResults: [] });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markLessonComplete = async (req, res) => {
  try {
    const { courseId, lessonId } = req.params;
    let progress = await Progress.findOne({ user: req.user._id, course: courseId });
    if (!progress) progress = await Progress.create({ user: req.user._id, course: courseId });
    if (!progress.completedLessons.map(String).includes(String(lessonId))) {
      progress.completedLessons.push(lessonId);
      const course = await Course.findById(courseId);
      progress.progressPercentage = course.lessons.length > 0
        ? (progress.completedLessons.length / course.lessons.length) * 100 : 0;
      progress.lastAccessed = Date.now();
      await progress.save();
    }
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

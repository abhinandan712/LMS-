const Quiz = require('../models/Quiz');
const Course = require('../models/Course');
const Progress = require('../models/Progress');

exports.createQuiz = async (req, res) => {
  try {
    const course = await Course.findById(req.body.course);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const quiz = await Quiz.create(req.body);
    course.quizzes.push(quiz._id);
    await course.save();
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const quizData = quiz.toObject();
    if (req.user.role === 'student') {
      quizData.questions = quizData.questions.map(({ question, options, points, _id }) => ({ question, options, points, _id }));
    }
    res.json(quizData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const { answers } = req.body;
    let score = 0, totalPoints = 0;
    quiz.questions.forEach((q, i) => {
      totalPoints += q.points;
      if (Number(answers[i]) === q.correctAnswer) score += q.points;
    });
    const percentage = totalPoints > 0 ? (score / totalPoints) * 100 : 0;
    const passed = percentage >= quiz.passingScore;
    let progress = await Progress.findOne({ user: req.user._id, course: quiz.course });
    if (!progress) progress = await Progress.create({ user: req.user._id, course: quiz.course });
    progress.quizResults.push({ quiz: quiz._id, score: percentage, passed });
    await progress.save();
    res.json({ score: percentage, passed, totalPoints, earnedPoints: score });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const course = await Course.findById(quiz.course);
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    Object.assign(quiz, req.body);
    await quiz.save();
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const course = await Course.findById(quiz.course);
    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await quiz.deleteOne();
    course.quizzes.pull(quiz._id);
    await course.save();
    res.json({ message: 'Quiz deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

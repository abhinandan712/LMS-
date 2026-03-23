const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  quizResults: [{
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
    score: { type: Number },
    passed: { type: Boolean },
    completedAt: { type: Date, default: Date.now }
  }],
  progressPercentage: { type: Number, default: 0 },
  lastAccessed: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Progress', progressSchema);

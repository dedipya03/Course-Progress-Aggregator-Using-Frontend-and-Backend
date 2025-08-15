const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  platform: { type: String, default: 'manual' },
  name: { type: String, required: true, trim: true },
  link: { type: String, default: '' },
  progress: { type: Number, default: 0 }, // 0..100
  durationHours: { type: Number, default: 0 },
  externalCourseId: { type: String, default: null }
}, { timestamps: true });

CourseSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Course', CourseSchema);

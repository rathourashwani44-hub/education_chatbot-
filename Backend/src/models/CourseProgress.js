import mongoose from 'mongoose';

// One document per (student, course). Written by POST /api/learning/progress.
const courseProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    courseSlug: { type: String, required: true },
    totalLessons: { type: Number, default: 0, min: 0 },
    completedLessons: { type: Number, default: 0, min: 0 },
    scores: { type: [Number], default: [] }, // quiz scores, 0-100 (last 50 kept)
    minutesSpent: { type: Number, default: 0, min: 0 },
    lastActivityAt: Date,
  },
  { timestamps: true }
);

courseProgressSchema.index({ user: 1, courseSlug: 1 }, { unique: true });

export default mongoose.model('CourseProgress', courseProgressSchema);

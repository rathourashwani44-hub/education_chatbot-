import mongoose from 'mongoose';

// Daily study totals per student (date in UTC, format YYYY-MM-DD). Drives the performance chart.
const studyDaySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    minutes: { type: Number, default: 0, min: 0 },
    lessons: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

studyDaySchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model('StudyDay', studyDaySchema);

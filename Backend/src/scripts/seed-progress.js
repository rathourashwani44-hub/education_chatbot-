// Demo data for the learning dashboard.
// Usage (from Backend/):  npm run seed:progress -- student@example.com
import mongoose from 'mongoose';
import User from '../models/User.js';
import CourseProgress from '../models/CourseProgress.js';
import StudyDay from '../models/StudyDay.js';
import { COURSES } from '../config/courses.js';
import { dayKey } from '../services/learningSummary.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const email = process.argv[2];

if (!process.env.MONGO_URI || !email) {
  console.error('Usage: npm run seed:progress -- <user email>  (MONGO_URI must be set)');
  process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);
const user = await User.findOne({ email: email.toLowerCase() });
if (!user) {
  console.error(`No user found with email ${email}. Sign up on the site first.`);
  await mongoose.disconnect();
  process.exit(1);
}
if (!user.isPremium) console.warn('Warning: this user is not premium yet, so the dashboard will redirect them to pricing.');

await CourseProgress.deleteMany({ user: user._id });
await StudyDay.deleteMany({ user: user._id });

const now = Date.now();
const picks = COURSES.slice(0, 3);
const progressFractions = [0.62, 0.35, 0.8];

let totalMinutes = 0;
for (let d = 0; d < 30; d += 1) {
  if (Math.random() < 0.25) continue; // a few days off
  const minutes = 20 + Math.round(Math.random() * 70);
  totalMinutes += minutes;
  await StudyDay.create({
    user: user._id,
    date: dayKey(now - d * DAY_MS),
    minutes,
    lessons: Math.round(Math.random() * 3),
  });
}

for (const [i, course] of picks.entries()) {
  await CourseProgress.create({
    user: user._id,
    courseSlug: course.slug,
    totalLessons: course.totalLessons,
    completedLessons: Math.round(course.totalLessons * progressFractions[i]),
    scores: Array.from({ length: 6 }, () => 60 + Math.round(Math.random() * 35)),
    minutesSpent: Math.round(totalMinutes / picks.length),
    lastActivityAt: new Date(now - i * 2 * DAY_MS),
  });
}

console.log(`Seeded ${picks.length} courses and 30 days of study history for ${user.email}.`);
await mongoose.disconnect();

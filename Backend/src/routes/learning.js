import { Router } from 'express';
import requireAuth from '../middleware/requireAuth.js';
import requirePremium from '../middleware/requirePremium.js';
import CourseProgress from '../models/CourseProgress.js';
import StudyDay from '../models/StudyDay.js';
import { COURSE_BY_SLUG } from '../config/courses.js';
import { buildDashboard, dayKey } from '../services/learningSummary.js';

const router = Router();
const DAY_MS = 24 * 60 * 60 * 1000;

/** Returns the number if it is a whole number within [min, max], otherwise null. */
const intIn = (value, min, max) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};

// Student's own performance numbers (premium members only).
router.get('/dashboard', requireAuth, requirePremium, async (req, res, next) => {
  try {
    const now = new Date();
    const since = dayKey(now.getTime() - 59 * DAY_MS); // 60 days: enough for the streak
    const [progress, studyDays] = await Promise.all([
      CourseProgress.find({ user: req.user._id }).lean(),
      StudyDay.find({ user: req.user._id, date: { $gte: since } }).lean(),
    ]);
    res.json({ ...buildDashboard({ progress, studyDays, now }), user: req.user.toSafe() });
  } catch (e) {
    next(e);
  }
});

// Called by the course player when a student finishes lessons, takes a quiz or studies.
// completedLessons is the running total for that course, so it can only go up.
router.post('/progress', requireAuth, requirePremium, async (req, res, next) => {
  try {
    const course = COURSE_BY_SLUG[req.body?.courseSlug];
    if (!course) return res.status(400).json({ message: 'Unknown course.' });

    const completed = intIn(req.body.completedLessons, 0, course.totalLessons);
    const minutes = intIn(req.body.minutes ?? 0, 0, 240);
    const score = req.body.score == null ? null : intIn(req.body.score, 0, 100);
    if (completed === null || minutes === null || (req.body.score != null && score === null)) {
      return res.status(400).json({ message: 'Invalid progress values.' });
    }

    const userId = req.user._id;
    const now = new Date();
    const previous = await CourseProgress.findOne({ user: userId, courseSlug: course.slug }).lean();

    await CourseProgress.updateOne(
      { user: userId, courseSlug: course.slug },
      {
        $set: { totalLessons: course.totalLessons, lastActivityAt: now },
        $max: { completedLessons: completed },
        $inc: { minutesSpent: minutes },
        ...(score !== null ? { $push: { scores: { $each: [score], $slice: -50 } } } : {}),
      },
      { upsert: true }
    );

    const lessonsDone = Math.max(0, completed - (previous?.completedLessons ?? 0));
    await StudyDay.updateOne(
      { user: userId, date: dayKey(now) },
      { $inc: { minutes, lessons: lessonsDone } },
      { upsert: true }
    );

    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

export default router;

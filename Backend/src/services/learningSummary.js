import { COURSES, COURSE_BY_SLUG } from '../config/courses.js';

const DAY_MS = 24 * 60 * 60 * 1000;

/** YYYY-MM-DD in UTC. */
export const dayKey = (time) => new Date(time).toISOString().slice(0, 10);

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const pct = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);
const average = (xs) => (xs.length ? Math.round(sum(xs) / xs.length) : null);

/** Consecutive days with study time, counting back from today (or from yesterday if today is empty). */
function currentStreak(minutesByDay, today) {
  let t = new Date(`${today}T00:00:00Z`).getTime();
  if (!(minutesByDay.get(dayKey(t))?.minutes > 0)) t -= DAY_MS;
  let count = 0;
  while (minutesByDay.get(dayKey(t))?.minutes > 0) {
    count += 1;
    t -= DAY_MS;
  }
  return count;
}

/**
 * Turns raw progress documents into everything the learning dashboard shows.
 * Kept free of database calls so it can be tested on its own.
 */
export function buildDashboard({ progress: rawProgress, studyDays, now = new Date(), rangeDays = 30 }) {
  const today = dayKey(now);
  // Ignore records for courses that have since been removed from the catalogue.
  const progress = rawProgress.filter((p) => COURSE_BY_SLUG[p.courseSlug]);
  const minutesByDay = new Map(studyDays.map((d) => [d.date, d]));

  // Oldest first, with empty days filled in so the chart has no gaps.
  const activity = [];
  for (let i = rangeDays - 1; i >= 0; i -= 1) {
    const key = dayKey(now.getTime() - i * DAY_MS);
    const row = minutesByDay.get(key);
    activity.push({ date: key, minutes: row?.minutes ?? 0, lessons: row?.lessons ?? 0 });
  }

  const courses = progress
    .map((p) => {
      const meta = COURSE_BY_SLUG[p.courseSlug];
      const totalLessons = p.totalLessons || meta?.totalLessons || 0;
      const completedLessons = Math.min(p.completedLessons, totalLessons || p.completedLessons);
      return {
        slug: p.courseSlug,
        title: meta?.title ?? p.courseSlug,
        track: meta?.track ?? '',
        completedLessons,
        totalLessons,
        percent: pct(completedLessons, totalLessons),
        avgScore: average(p.scores ?? []),
        minutes: p.minutesSpent ?? 0,
        lastActivityAt: p.lastActivityAt ?? p.updatedAt ?? null,
      };
    })
    .sort((a, b) => new Date(b.lastActivityAt || 0) - new Date(a.lastActivityAt || 0));

  const totalLessons = sum(courses.map((c) => c.totalLessons));
  const completedLessons = sum(courses.map((c) => c.completedLessons));
  const allScores = progress.flatMap((p) => p.scores ?? []);
  const minutesAll = sum(progress.map((p) => p.minutesSpent ?? 0));
  const enrolled = new Set(progress.map((p) => p.courseSlug));

  return {
    summary: {
      enrolledCount: courses.length,
      completedLessons,
      totalLessons,
      completionRate: pct(completedLessons, totalLessons),
      averageScore: average(allScores),
      hoursLearned: Math.round((minutesAll / 60) * 10) / 10,
      streakDays: currentStreak(minutesByDay, today),
      activeDays: activity.filter((a) => a.minutes > 0).length,
      rangeDays,
    },
    activity,
    courses,
    recommended: COURSES.filter((c) => !enrolled.has(c.slug)).slice(0, 3),
  };
}

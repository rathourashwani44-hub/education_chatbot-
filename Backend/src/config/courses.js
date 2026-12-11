// Premium course catalogue. Slugs must match the course cards on the homepage (Courses.jsx).
// totalLessons values are placeholders: replace them with the real lesson counts.
export const COURSES = [
  { slug: 'web-development', title: 'Web Development', track: 'Computer', totalLessons: 48 },
  { slug: 'accounting-and-finance', title: 'Accounting and Finance', track: 'Diploma', totalLessons: 40 },
  { slug: 'data-structures', title: 'Data Structures', track: 'Computer', totalLessons: 36 },
  { slug: 'science-and-engineering', title: 'Science and Engineering', track: 'Bachelor', totalLessons: 60 },
  { slug: 'biology-and-conservation', title: 'Biology and Conservation', track: 'Bachelor', totalLessons: 52 },
  { slug: 'art-and-design', title: 'Art and Design', track: 'Diploma', totalLessons: 30 },
];

export const COURSE_BY_SLUG = Object.fromEntries(COURSES.map((c) => [c.slug, c]));

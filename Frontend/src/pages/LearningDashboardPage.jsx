import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { api } from '../api';
import useTheme from '../hooks/useTheme';
import UserMenu from '../components/auth/UserMenu';
import { ActivityChart, ProgressBar, Ring, StatCard, timeAgo } from '../features/learning/dashboardParts';
import '../features/learning/learning.css';

const RANGES = [7, 14, 30];

export default function LearningDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { theme, toggle } = useTheme();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState(30);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setData(await api('/api/learning/dashboard'));
    } catch (e) {
      if (e.status === 402) return navigate('/pricing', { replace: true });
      if (e.status === 401) return navigate('/signin', { replace: true });
      setError(e.message || 'Could not load your dashboard.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    load();
  }, [load]);

  const firstName = (user?.name || 'there').split(' ')[0];
  const initials = (user?.name || '?').split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');

  return (
    <div className="ld-page">
      <div className="ld-shell">
        <aside className="ld-sidebar" aria-label="Learning navigation">
          <Link to="/" className="ld-brand">
            <span className="ld-brand-mark" aria-hidden="true">
              <i className="bi bi-mortarboard-fill" />
            </span>
            <span>Educhat<span className="ld-dot">.</span></span>
          </Link>

          <Link to="/" className="ld-back">
            <i className="bi bi-arrow-left" aria-hidden="true" />
            Back to website
          </Link>

          <nav className="ld-nav">
            <a href="#ld-overview" className="is-active"><i className="bi bi-grid-1x2-fill" />Dashboard</a>
            <a href="#ld-courses"><i className="bi bi-journal-bookmark-fill" />My courses</a>
            <a href="#ld-performance"><i className="bi bi-graph-up-arrow" />Performance</a>
            <a href="#ld-recommended"><i className="bi bi-stars" />Recommended</a>
          </nav>

          <div className="ld-side-foot">
            <span>Membership</span>
            <strong>{user?.plan ? `${user.plan.toUpperCase()} plan` : 'Premium'}</strong>
          </div>
        </aside>

        <main className="ld-main">
          <header className="ld-topbar">
            <div>
              <p className="ld-eyebrow">Learning dashboard</p>
              <h1>Welcome back, {firstName}</h1>
            </div>
            <div className="ld-top-actions">
              <Link to="/" className="ld-btn ld-btn-primary" aria-label="Back to website">
                <i className="bi bi-arrow-left" aria-hidden="true" />
                <span className="ld-back-text">Back to website</span>
              </Link>
              <button
                type="button"
                className="ld-iconbtn"
                onClick={toggle}
                aria-label="Toggle light and dark theme"
                title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
              >
                <i className={`bi ${theme === 'dark' ? 'bi-sun' : 'bi-moon-stars'}`} aria-hidden="true" />
              </button>
              <UserMenu />
            </div>
          </header>

          {loading && (
            <div className="ld-loading" role="status" aria-label="Loading your dashboard">
              <div className="spinner-border" style={{ color: 'var(--gec-accent)' }} />
            </div>
          )}

          {!loading && error && (
            <div className="ld-error" role="alert">
              <span>{error}</span>
              <button type="button" className="ld-btn" onClick={load}>Try again</button>
            </div>
          )}

          {!loading && data && (
            <DashboardBody data={data} initials={initials} range={range} setRange={setRange} user={user} />
          )}
        </main>
      </div>
    </div>
  );
}

function DashboardBody({ data, initials, range, setRange, user }) {
  const { summary: s, activity, courses, recommended } = data;
  const series = activity.slice(-range);
  const consistency = s.rangeDays ? Math.round((s.activeDays / s.rangeDays) * 100) : 0;
  const recent = courses.filter((c) => c.lastActivityAt).slice(0, 5);

  return (
    <>
      <section className="ld-stats" id="ld-overview" aria-label="Summary">
        <StatCard tone="amber" icon="bi-journal-bookmark-fill" label="Courses enrolled" value={s.enrolledCount} hint="Included in your plan" />
        <StatCard tone="teal" icon="bi-check2-circle" label="Lessons completed" value={`${s.completedLessons}/${s.totalLessons}`} hint={`${s.completionRate}% complete`} />
        <StatCard tone="deep" icon="bi-bar-chart-line" label="Average score" value={s.averageScore == null ? '—' : `${s.averageScore}%`} hint="From quizzes" />
        <StatCard tone="navy" icon="bi-clock-history" label="Hours learned" value={s.hoursLearned} hint={`${s.streakDays}-day streak`} />
      </section>

      <div className="ld-grid-2" id="ld-performance">
        <section className="ld-card" aria-labelledby="ld-perf-title">
          <div className="ld-card-head">
            <div>
              <h2 id="ld-perf-title">Performance overview</h2>
              <p>Minutes studied per day</p>
            </div>
            <div className="ld-seg" role="group" aria-label="Date range">
              {RANGES.map((r) => (
                <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>
                  {r} days
                </button>
              ))}
            </div>
          </div>
          <ActivityChart values={series.map((a) => a.minutes)} labels={series.map((a) => a.date)} />
        </section>

        <section className="ld-card ld-profile" aria-label="Student profile">
          <div className="ld-avatar" aria-hidden="true">
            {user?.avatar ? <img src={user.avatar} alt="" referrerPolicy="no-referrer" /> : initials}
          </div>
          <h3>{user?.name}</h3>
          <span className="ld-role">{user?.email}</span>
          <span className="ld-pill">{user?.plan ? `${user.plan.toUpperCase()} member` : 'Premium member'}</span>
          <div className="ld-rings">
            <Ring value={s.completionRate} label="Completion" tone="amber" />
            <Ring value={s.averageScore ?? 0} label="Avg score" tone="teal" />
            <Ring value={consistency} label="Consistency" tone="plain" />
          </div>
        </section>
      </div>

      <div className="ld-grid-2 ld-row3" id="ld-courses">
        <section className="ld-card" aria-labelledby="ld-courses-title">
          <div className="ld-card-head">
            <h2 id="ld-courses-title">My courses</h2>
          </div>
          {courses.length === 0 ? (
            <p className="ld-empty">You haven’t started a course yet. Your progress, scores and study time will appear here once you begin learning.</p>
          ) : (
            courses.map((c) => (
              <article className="ld-course" key={c.slug}>
                <div className="ld-course-head">
                  <div>
                    <span className="ld-course-title">{c.title}</span>
                    <div className="ld-course-meta">
                      {c.track && <>{c.track} · </>}{c.completedLessons}/{c.totalLessons} lessons
                      {c.avgScore != null && <> · avg score {c.avgScore}%</>}
                    </div>
                  </div>
                  <strong className="ld-pct">{c.percent}%</strong>
                </div>
                <ProgressBar percent={c.percent} />
              </article>
            ))
          )}
        </section>

        <section className="ld-card" aria-labelledby="ld-activity-title">
          <div className="ld-card-head">
            <h2 id="ld-activity-title">Recent activity</h2>
          </div>
          {recent.length === 0 ? (
            <p className="ld-empty">Recent lessons and quizzes will show up here.</p>
          ) : (
            <ul className="ld-activity">
              {recent.map((c) => (
                <li key={c.slug}>
                  <span className="ld-act-ic" aria-hidden="true"><i className="bi bi-play-circle" /></span>
                  <div>
                    <div className="ld-act-text">Studied <strong>{c.title}</strong></div>
                    <div className="ld-act-sub">{timeAgo(c.lastActivityAt)} · {c.minutes} min total</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="ld-card ld-recommended" id="ld-recommended" aria-labelledby="ld-rec-title">
        <div className="ld-card-head">
          <div>
            <h2 id="ld-rec-title">Recommended for you</h2>
            <p>More courses included in your plan</p>
          </div>
        </div>
        {recommended.length === 0 ? (
          <p className="ld-empty">You’re enrolled in every course in the catalogue.</p>
        ) : (
          <div className="ld-rec">
            {recommended.map((c) => (
              <article className="ld-rec-card" key={c.slug}>
                <span className="ld-act-ic" aria-hidden="true"><i className="bi bi-book" /></span>
                <h3>{c.title}</h3>
                <p>{c.track} · {c.totalLessons} lessons</p>
                <div className="ld-rec-foot">
                  <span className="ld-tag">Included</span>
                  <span>Not started</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

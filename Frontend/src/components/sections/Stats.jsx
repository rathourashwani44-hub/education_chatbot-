import Counter from '../ui/Counter';

export default function Stats() {
  return (
    <section className="section-deep stats-deep">
            <div className="container">
              <div className="row g-4 text-center">
                <div className="col-6 col-lg-3 reveal">
                  <div className="stat-item">
                    <span className="s-icon"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></span>
                    <div className="s-num"><Counter value={67} /><span className="plus">+</span></div>
                    <div className="s-label">Total Courses</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3 reveal" style={{ transitionDelay: ".08s" }}>
                  <div className="stat-item">
                    <span className="s-icon"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg></span>
                    <div className="s-num"><Counter value={12400} /><span className="plus">+</span></div>
                    <div className="s-label">Happy Students</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3 reveal" style={{ transitionDelay: ".16s" }}>
                  <div className="stat-item">
                    <span className="s-icon"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /></svg></span>
                    <div className="s-num"><Counter value={93} /></div>
                    <div className="s-label">Skilled Lecturers</div>
                  </div>
                </div>
                <div className="col-6 col-lg-3 reveal" style={{ transitionDelay: ".24s" }}>
                  <div className="stat-item">
                    <span className="s-icon"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M8.2 13.9 7 22l5-3 5 3-1.2-8.1" /></svg></span>
                    <div className="s-num"><Counter value={48} /><span className="plus">+</span></div>
                    <div className="s-label">Awards Won</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
  );
}

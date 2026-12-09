export default function Features() {
  return (
    <section className="container features-section">
            <div className="row g-4">
              <div className="col-sm-6 col-lg-3 reveal">
                <div className="feature-card">
                  <span className="f-num">01</span>
                  <span className="f-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 2 7l10 5 10-5z" /><path d="M6 9.5V15c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5V9.5" /><path d="M22 7v6" /></svg></span>
                  <h3>Scholarship Facility</h3>
                  <p className="text-muted-2 mb-0">Merit and need-based scholarships make quality education accessible to every learner.</p>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".08s" }}>
                <div className="feature-card">
                  <span className="f-num">02</span>
                  <span className="f-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9" /><path d="M16 3.1a4 4 0 0 1 0 7.8" /></svg></span>
                  <h3>Skilled Lecturers</h3>
                  <p className="text-muted-2 mb-0">Learn from industry-experienced faculty who mentor you well beyond the classroom.</p>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".16s" }}>
                <div className="feature-card">
                  <span className="f-num">03</span>
                  <span className="f-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></span>
                  <h3>Modern Library</h3>
                  <p className="text-muted-2 mb-0">A best notes and digital library keeps every resource a few clicks away.</p>
                </div>
              </div>
              <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".24s" }}>
                <div className="feature-card">
                  <span className="f-num">04</span>
                  <span className="f-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg></span>
                  <h3>Affordable Price</h3>
                  <p className="text-muted-2 mb-0">Transparent tuition and flexible payment plans keep your education within reach.</p>
                </div>
              </div>
            </div>
          </section>
  );
}

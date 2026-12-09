export default function Departments() {
  return (
    <section className="section" id="departments">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Department</span>
                <h2 className="mb-3">Browse Our <span className="title-accent">Department</span></h2>
                <p className="text-muted-2 mb-0">Find the faculty that fits your ambition — each department offers undergraduate and postgraduate pathways.</p>
              </div>

              <div className="row g-4">
                <div className="col-sm-6 col-lg-3 reveal">
                  <article className="dept-card">
                    <span className="d-icon">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3" /><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" /></svg>
                    </span>
                    <h3>Business &amp; Engineering</h3>
                    <p>Management, mechanical, civil and electrical programs.</p>
                    <a href="#courses" className="d-link">Learn More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  </article>
                </div>
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="dept-card">
                    <span className="d-icon">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M5 7l7-4 7 4M4 11h16M6 11v6M18 11v6M4 17h16" /></svg>
                    </span>
                    <h3>Law &amp; Criminology</h3>
                    <p>Legal studies, justice, and public policy disciplines.</p>
                    <a href="#courses" className="d-link">Learn More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  </article>
                </div>
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="dept-card">
                    <span className="d-icon">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M7 8l2 2-2 2M11 12h4" /></svg>
                    </span>
                    <h3>IT &amp; Data Science</h3>
                    <p>Software, AI, analytics and cloud computing tracks.</p>
                    <a href="#courses" className="d-link">Learn More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  </article>
                </div>
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".24s" }}>
                  <article className="dept-card">
                    <span className="d-icon">
                      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5a6 6 0 1 0 6 6V4a2 2 0 0 0-2-2z" /><path d="M9 9h6" /><circle cx="20" cy="10" r="2" /></svg>
                    </span>
                    <h3>Health &amp; Medicine</h3>
                    <p>Nursing, public health and biomedical sciences.</p>
                    <a href="#courses" className="d-link">Learn More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  </article>
                </div>
              </div>
            </div>
          </section>
  );
}

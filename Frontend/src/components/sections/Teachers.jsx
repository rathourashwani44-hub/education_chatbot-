export default function Teachers() {
  return (
    <section className="section" id="teachers">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Our Teachers</span>
                <h2 className="mb-3">Meet With Our <span className="title-accent">Teachers</span></h2>
                <p className="text-muted-2 mb-0">Learn from experienced educators and industry professionals who are dedicated to helping you reach your goals.</p>
              </div>

              <div className="row g-4">
                {/* Teacher 1 */}
                <div className="col-sm-6 col-lg-3 reveal">
                  <article className="teacher-card">
                    <div className="teacher-photo">
                      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80" alt="Angela T. Vigil" loading="lazy" />
                      <div className="t-social">
                        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 22v-9h3l.5-4H13V6.5c0-1.1.3-1.9 1.9-1.9H17V1.1C16.6 1 15.4 1 14.1 1 11.3 1 9.4 2.7 9.4 5.9V9H6.5v4H9.4v9z" /></svg></a>
                        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2.2z" /></svg></a>
                        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.9 5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 0 1 3.8 0zM3.4 8.4h3.1V21H3.4zM9 8.4h3v1.7h.1c.4-.8 1.5-1.7 3-1.7 3.3 0 3.9 2.1 3.9 4.9V21h-3.1v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21H9z" /></svg></a>
                      </div>
                    </div>
                    <div className="teacher-body">
                      <h3>Angela T. Vigil</h3>
                      <span className="role">Associate Professor</span>
                    </div>
                  </article>
                </div>
                {/* Teacher 2 */}
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="teacher-card">
                    <div className="teacher-photo">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Frank A. Mitchell" loading="lazy" />
                      <div className="t-social">
                        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 22v-9h3l.5-4H13V6.5c0-1.1.3-1.9 1.9-1.9H17V1.1C16.6 1 15.4 1 14.1 1 11.3 1 9.4 2.7 9.4 5.9V9H6.5v4H9.4v9z" /></svg></a>
                        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2.2z" /></svg></a>
                        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.9 5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 0 1 3.8 0zM3.4 8.4h3.1V21H3.4zM9 8.4h3v1.7h.1c.4-.8 1.5-1.7 3-1.7 3.3 0 3.9 2.1 3.9 4.9V21h-3.1v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21H9z" /></svg></a>
                      </div>
                    </div>
                    <div className="teacher-body">
                      <h3>Frank A. Mitchell</h3>
                      <span className="role">Associate Professor</span>
                    </div>
                  </article>
                </div>
                {/* Teacher 3 */}
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="teacher-card">
                    <div className="teacher-photo">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80" alt="Susan D. Lansford" loading="lazy" />
                      <div className="t-social">
                        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 22v-9h3l.5-4H13V6.5c0-1.1.3-1.9 1.9-1.9H17V1.1C16.6 1 15.4 1 14.1 1 11.3 1 9.4 2.7 9.4 5.9V9H6.5v4H9.4v9z" /></svg></a>
                        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2.2z" /></svg></a>
                        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.9 5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 0 1 3.8 0zM3.4 8.4h3.1V21H3.4zM9 8.4h3v1.7h.1c.4-.8 1.5-1.7 3-1.7 3.3 0 3.9 2.1 3.9 4.9V21h-3.1v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21H9z" /></svg></a>
                      </div>
                    </div>
                    <div className="teacher-body">
                      <h3>Susan D. Lansford</h3>
                      <span className="role">HOD &amp; Founder</span>
                    </div>
                  </article>
                </div>
                {/* Teacher 4 */}
                <div className="col-sm-6 col-lg-3 reveal" style={{ transitionDelay: ".24s" }}>
                  <article className="teacher-card">
                    <div className="teacher-photo">
                      <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80" alt="Dennis A. Pruitt" loading="lazy" />
                      <div className="t-social">
                        <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13 22v-9h3l.5-4H13V6.5c0-1.1.3-1.9 1.9-1.9H17V1.1C16.6 1 15.4 1 14.1 1 11.3 1 9.4 2.7 9.4 5.9V9H6.5v4H9.4v9z" /></svg></a>
                        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1a11.3 11.3 0 0 0 6.1 1.8c7.4 0 11.4-6.1 11.4-11.4v-.5c.8-.6 1.5-1.3 2-2.2z" /></svg></a>
                        <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.9 5a1.9 1.9 0 1 1-3.8 0 1.9 1.9 0 0 1 3.8 0zM3.4 8.4h3.1V21H3.4zM9 8.4h3v1.7h.1c.4-.8 1.5-1.7 3-1.7 3.3 0 3.9 2.1 3.9 4.9V21h-3.1v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21H9z" /></svg></a>
                      </div>
                    </div>
                    <div className="teacher-body">
                      <h3>Dennis A. Pruitt</h3>
                      <span className="role">Associate Professor</span>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
  );
}

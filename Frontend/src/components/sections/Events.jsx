export default function Events() {
  return (
    <section className="section section-alt" id="events">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Events</span>
                <h2 className="mb-3">Our Upcoming <span className="title-accent">Events</span></h2>
                <p className="text-muted-2 mb-0">Workshops, seminars and open days — join us on campus and online throughout the year.</p>
              </div>

              <div className="row g-4">
                {/* Event 1 */}
                <div className="col-md-6 col-lg-4 reveal">
                  <article className="event-card">
                    <div className="event-thumb">
                      <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80" alt="Digital learning workshop" loading="lazy" />
                      <span className="event-date"><span className="d">24</span><span className="m">June</span></span>
                    </div>
                    <div className="event-body">
                      <div className="event-meta">
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>10:00 AM</span>
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>Surat</span>
                      </div>
                      <h3><a href="#events">Digital Learning and Course Expo</a></h3>
                      <p>Explore the latest in online education and meet our course advisors.</p>
                      <a href="#events" className="read-link">Read More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                    </div>
                  </article>
                </div>
                {/* Event 2 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="event-card">
                    <div className="event-thumb">
                      <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80" alt="International scholarship seminar" loading="lazy" />
                      <span className="event-date"><span className="d">02</span><span className="m">July</span></span>
                    </div>
                    <div className="event-body">
                      <div className="event-meta">
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>09:30 AM</span>
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>Channai</span>
                      </div>
                      <h3><a href="#events">International Scholarship Day</a></h3>
                      <p>Learn about funding opportunities for students from around the world.</p>
                      <a href="#events" className="read-link">Read More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                    </div>
                  </article>
                </div>
                {/* Event 3 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="event-card">
                    <div className="event-thumb">
                      <img src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=800&q=80" alt="College career event" loading="lazy" />
                      <span className="event-date"><span className="d">18</span><span className="m">July</span></span>
                    </div>
                    <div className="event-body">
                      <div className="event-meta">
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>11:00 AM</span>
                        <span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>Noida/Delhi</span>
                      </div>
                      <h3><a href="#events">College Career Counseling Event</a></h3>
                      <p>One-on-one sessions with mentors to help you plan your future path.</p>
                      <a href="#events" className="read-link">Read More <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
  );
}

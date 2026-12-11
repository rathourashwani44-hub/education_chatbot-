import { Link } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

export default function Courses() {
  const { user } = useAuth();
  // Premium members go straight to their learning dashboard; everyone else sees the plans.
  const courseHref = user?.isPremium ? '/learn' : '/pricing';

  return (
    <section className="section section-alt" id="courses">
            <div className="container">
              <div className="section-head text-center mx-auto mb-5 reveal">
                <span className="eyebrow is-center justify-content-center">Our Courses</span>
                <h2 className="mb-3">Let's Check Our <span className="title-accent">Popular Courses</span></h2>
                <p className="text-muted-2 mb-0">Explore programs across science, business, health, and the arts — each one taught by faculty who've worked in the field.</p>
              </div>

              <div className="row g-4">
                {/* Course 1 */}
                <div className="col-md-6 col-lg-4 reveal">
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://www.cdmi.in/courses@2x/web-developments.webp" alt="Health and medicine students in a lab" loading="lazy" />
                      <span className="price-tag">$320</span>
                      <span className="cat-tag">Web Development</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Web Development</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>06 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>1.2k Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Computer</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
                {/* Course 2 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" alt="Accounting and finance charts on a desk" loading="lazy" />
                      <span className="price-tag">$280</span>
                      <span className="cat-tag">Business</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Accounting and Finance</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>08 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>980 Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Diploma</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
                {/* Course 3 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0MoBBs-YzeHNjOQE4_GI4wHcdhDpxekhX0s6bzU3W9iuAj0vaSBDtNFc&s=10" alt="Health administration professionals reviewing data" loading="lazy" />
                      <span className="price-tag">$350</span>
                      <span className="cat-tag">Data Structure</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Data Structures</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>10 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>740 Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Computer</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
                {/* Course 4 */}
                <div className="col-md-6 col-lg-4 reveal">
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80" alt="Engineering student working with equipment" loading="lazy" />
                      <span className="price-tag">$420</span>
                      <span className="cat-tag">Engineering</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Science and Engineering</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>12 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>1.5k Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Bachelor</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
                {/* Course 5 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".08s" }}>
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80" alt="Biology and conservation field study" loading="lazy" />
                      <span className="price-tag">$300</span>
                      <span className="cat-tag">Science</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Biology and Conservation</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>09 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>860 Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Bachelor</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
                {/* Course 6 */}
                <div className="col-md-6 col-lg-4 reveal" style={{ transitionDelay: ".16s" }}>
                  <article className="course-card">
                    <div className="course-thumb">
                      <img src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80" alt="Art and design studio with creative tools" loading="lazy" />
                      <span className="price-tag">$260</span>
                      <span className="cat-tag">Creative</span>
                    </div>
                    <div className="course-body">
                      <div className="stars" aria-label="Rated 5 out of 5">★★★★★</div>
                      <h3><Link to={courseHref}>Art and Design</Link></h3>
                      <div className="course-meta">
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>07 Months</span>
                        <span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>1.1k Enrolled</span>
                      </div>
                      <div className="course-foot">
                        <span className="small text-muted-2">Diploma</span>
                        <Link to={courseHref} className="read-link m-0">View Course <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <div className="text-center mt-5 reveal">
                <Link to={courseHref} className="btn-gec btn-gec-primary">Browse All Courses</Link>
              </div>
            </div>
          </section>
  );
}

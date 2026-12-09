import SkillFill from '../ui/SkillFill';
import DemoForm, { FormNote } from '../ui/DemoForm';

export default function Enroll() {
  return (
    <section className="section section-deep" id="enroll">
            <div className="container">
              <div className="row g-5 align-items-center">
                {/* Form */}
                <div className="col-lg-5 reveal">
                  <div className="enroll-form">
                    <span className="enroll-tag">Start Your Enrollment</span>
                    <h3>Apply For Admission Or Free Advice</h3>
                    <DemoForm noValidate>
                      <div className="mb-3">
                        <input type="text" className="form-control" name="name" placeholder="Your Name" required />
                      </div>
                      <div className="mb-3">
                        <input type="email" className="form-control" name="email" placeholder="Email Address" required />
                      </div>
                      <div className="mb-3">
                        <input type="tel" className="form-control" name="phone" placeholder="Phone Number" />
                      </div>
                      <div className="mb-3">
                        <select className="form-select" name="course" required defaultValue="">
                          <option value="" disabled>Choose a Course</option>
                          <option>Science and Engineering</option>
                          <option>Accounting and Finance</option>
                          <option>Health Administration</option>
                          <option>Art and Design</option>
                          <option>Biology and Conservation</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <textarea className="form-control" name="message" rows="3" placeholder="Your Message"></textarea>
                      </div>
                      <button type="submit" className="btn-gec btn-gec-primary w-100">Enroll Now
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </button>
                      <FormNote as="p" className="form-note small mt-3 mb-0">Thanks — we'll be in touch shortly!</FormNote>
                    </DemoForm>
                  </div>
                </div>

                {/* Skills */}
                <div className="col-lg-6 offset-lg-1 reveal" style={{ transitionDelay: ".1s" }}>
                  <span className="eyebrow is-light">Our Skills</span>
                  <h2 className="text-white mb-3">Explore Your <span className="title-accent">Creativity</span> And Talent With Us</h2>
                  <p className="text-muted-2 mb-4">Our programs are built around real-world skills. Here's where our graduates consistently excel — measured by employer feedback and placement outcomes.</p>

                  <div className="skill">
                    <div className="skill-head"><span>Academic Excellence</span><span>90%</span></div>
                    <div className="skill-track"><SkillFill value={90} /></div>
                  </div>
                  <div className="skill">
                    <div className="skill-head"><span>Practical Training</span><span>88%</span></div>
                    <div className="skill-track"><SkillFill value={88} /></div>
                  </div>
                  <div className="skill">
                    <div className="skill-head"><span>Career Placement</span><span>92%</span></div>
                    <div className="skill-track"><SkillFill value={92} /></div>
                  </div>
                  <div className="skill">
                    <div className="skill-head"><span>Student Satisfaction</span><span>95%</span></div>
                    <div className="skill-track"><SkillFill value={95} /></div>
                  </div>

                  <a href="#courses" className="btn-gec btn-gec-light mt-4">Learn More
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </section>
  );
}

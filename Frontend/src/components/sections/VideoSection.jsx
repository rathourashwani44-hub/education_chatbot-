import { useState } from 'react';
import VideoModal from '../ui/VideoModal';


export default function VideoSection() {
  const [open, setOpen] = useState(false);

  return (
    <>
    <section className="section" id="video">
            <div className="container">
              <div className="video-band reveal">
                <div className="v-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80')" }}></div>
                <div className="position-relative text-center px-3" style={{ zIndex: "2" }}>
                  <span className="eyebrow is-light is-center justify-content-center">Latest Video</span>
                  <h2 className="text-white mb-3">Let's Check Our <span className="title-accent">Latest Video</span></h2>
                  <p className="text-white-70 mx-auto mb-4" style={{ maxWidth: "520px" }}>Take a quick tour of our campus, classrooms and student life — see what makes learning at Eduka different.</p>
                  <button className="video-play" type="button" onClick={() => setOpen(true)} aria-label="Play campus tour video">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <span className="video-play-label">Watch the campus tour</span>
                </div>
              </div>
            </div>
          </section>
    <VideoModal
      open={open}
      onClose={() => setOpen(false)}
      src="https://www.youtube.com/embed/zr_zUlA8U2A?rel=0"
      title="Educhat campus tour"
    />
    </>
  );
}

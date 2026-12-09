import { useEffect } from 'react';
import Topbar from '../components/layout/Topbar';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/ui/ScrollToTop';
import ChatLauncher from '../components/layout/ChatLauncher';

import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import About from '../components/sections/About';
import Stats from '../components/sections/Stats';
import Courses from '../components/sections/Courses';
import VideoSection from '../components/sections/VideoSection';
import Teachers from '../components/sections/Teachers';
import WhyChoose from '../components/sections/WhyChoose';
import Gallery from '../components/sections/Gallery';
import Offer from '../components/sections/Offer';
import Events from '../components/sections/Events';
import Enroll from '../components/sections/Enroll';
import Departments from '../components/sections/Departments';
import Testimonials from '../components/sections/Testimonials';
import Blog from '../components/sections/Blog';
import PartnerStrip from '../components/sections/PartnerStrip';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

export default function HomePage() {
  useRevealOnScroll();

  useEffect(() => {
    document.body.classList.add('js-ready');
    return () => document.body.classList.remove('js-ready');
  }, []);

  return (
    <>
      <Topbar />
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Stats />
        <Courses />
        <VideoSection />
        <Teachers />
        <WhyChoose />
        <Gallery />
        <Offer />
        <Events />
        <Enroll />
        <Departments />
        <Testimonials />
        <Blog />
        <PartnerStrip />
      </main>
      <Footer />
      <ScrollToTop />
      <ChatLauncher />
    </>
  );
}

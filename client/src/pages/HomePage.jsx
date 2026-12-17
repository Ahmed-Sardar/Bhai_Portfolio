import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import About from '../sections/About';
import Contact from '../sections/Contact';
import Education from '../sections/Education';
import Experience from '../sections/Experience';
import Expertise from '../sections/Expertise';
import Hero from '../sections/Hero';
import Industries from '../sections/Industries';
import PersonalProfile from '../sections/PersonalProfile';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: 'start' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen bg-ivory">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Experience />
        <Expertise />
        <Industries />
        <Education />
        <PersonalProfile />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

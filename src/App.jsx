import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Insights from './components/Insights';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ContactModal from './components/ContactModal';
import ScrollToTopButton from './components/ScrollToTopButton';
import { scrollToSection } from './utils/scrollToSection';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleFooterLink = (event, targetId) => {
    event.preventDefault();
    scrollToSection(targetId);
  };

  const handleContactClick = (event) => {
    if (event) {
      event.preventDefault();
    }
    setIsContactOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-bg-cream overflow-x-hidden">
      {/* Left edge decorator */}
      <div className="deco deco-left" aria-hidden="true">
        <svg width="160" height="520" viewBox="0 0 160 520" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="120" r="90" stroke="#5883EF" strokeWidth="1" className="deco-shape deco-shape--a" />
          <circle cx="20" cy="120" r="55" stroke="#5883EF" strokeWidth="0.75" className="deco-shape deco-shape--a" />
          <circle cx="80" cy="340" r="60" stroke="#F7CC47" strokeWidth="1" className="deco-shape deco-shape--b" />
          <line x1="0" y1="220" x2="120" y2="260" stroke="#5883EF" strokeWidth="0.75" className="deco-shape deco-shape--c" />
          <line x1="0" y1="240" x2="100" y2="270" stroke="#5883EF" strokeWidth="0.5" className="deco-shape deco-shape--c" />
          <circle cx="50" cy="460" r="28" stroke="#221F8C" strokeWidth="0.75" className="deco-shape deco-shape--b" />
        </svg>
      </div>

      {/* Right edge decorator */}
      <div className="deco deco-right" aria-hidden="true">
        <svg width="160" height="520" viewBox="0 0 160 520" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="140" cy="200" r="80" stroke="#5883EF" strokeWidth="1" className="deco-shape deco-shape--b" />
          <circle cx="140" cy="200" r="45" stroke="#221F8C" strokeWidth="0.75" className="deco-shape deco-shape--b" />
          <circle cx="80" cy="80" r="38" stroke="#F7CC47" strokeWidth="1" className="deco-shape deco-shape--a" />
          <line x1="160" y1="320" x2="30" y2="360" stroke="#5883EF" strokeWidth="0.75" className="deco-shape deco-shape--c" />
          <line x1="160" y1="340" x2="50" y2="375" stroke="#5883EF" strokeWidth="0.5" className="deco-shape deco-shape--c" />
          <circle cx="110" cy="450" r="32" stroke="#5883EF" strokeWidth="0.75" className="deco-shape deco-shape--a" />
        </svg>
      </div>

      <Header onContactClick={handleContactClick} />

      <main className="relative z-10 pt-[5.625rem]">
        <Hero />
        <About />
        <Experience />
        <Insights />
        <Projects />
        <Skills />
        <Education />
      </main>

      <div className="bg-bg-section pt-16">
        <footer className="relative z-10 bg-dark-blue text-white py-12">
          <div className="max-w-[90em] mx-auto px-6 lg:px-20">
            <div className="text-sm font-montserrat uppercase tracking-[0.5em] mb-4">Stay Connected</div>
            <div className="flex flex-wrap gap-6 mb-8 text-sm font-montserrat">
              {['about', 'experience', 'insights', 'projects', 'skills', 'education'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={(event) => handleFooterLink(event, section)}
                  className="hover:text-primary-yellow transition-colors"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
            <div className="border-t border-white/20 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-montserrat text-sm">&copy; 2025 Jan Dexter Diaz. All Rights Reserved.</p>
              <a
                href="#"
                onClick={handleContactClick}
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] hover:text-primary-yellow transition-colors"
              >
                Let's build something great
                <i className="fas fa-arrow-right text-xs"></i>
              </a>
            </div>
          </div>
        </footer>

      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <ScrollToTopButton />
    </div>
  );
}

export default App;

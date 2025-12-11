import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ScrollToTopButton from './components/ScrollToTopButton';
import { scrollToSection } from './utils/scrollToSection';

function App() {
  const handleFooterLink = (event, targetId) => {
    event.preventDefault();
    scrollToSection(targetId);
  };

  return (
    <div className="relative min-h-screen bg-bg-cream overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <span className="gradient-blob gradient-blob--one" aria-hidden="true"></span>
        <span className="gradient-blob gradient-blob--two" aria-hidden="true"></span>
      </div>

      <Header />

      <main className="relative z-10 pt-[5.625rem]">
        <Hero />
        <About />
        <Projects />
        <Education />
        <Experience />
        <Skills />
      </main>

      <footer className="relative z-10 bg-gradient-to-b from-primary-blue to-dark-blue text-white py-12 mt-16">
        <div className="max-w-[90em] mx-auto px-20">
          <div className="text-sm font-montserrat uppercase tracking-[0.5em] mb-4">Stay Connected</div>
          <div className="flex flex-wrap gap-6 mb-8 text-sm font-montserrat">
            {['about', 'education', 'experience', 'projects', 'skills'].map((section) => (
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
            <p className="font-montserrat text-sm">© 2025 Jan Dexter Diaz. All Rights Reserved.</p>
            <a
              href="mailto:diazjandexter@gmail.com"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] hover:text-primary-yellow transition-colors"
            >
              Let's build something great
              <i className="fas fa-arrow-right text-xs"></i>
            </a>
          </div>
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}

export default App;

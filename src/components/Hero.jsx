import React from 'react';
import { scrollToSection } from '../utils/scrollToSection';

const stats = [
  { value: '18+', label: 'End-to-end builds launched' },
  { value: '12', label: 'Leadership roles held' },
  { value: '~2h', label: 'Average response time' }
];

const socialLinks = [
  { href: 'mailto:diazjandexter@gmail.com', icon: 'fas fa-envelope', label: 'Email JD' },
  { href: 'https://www.facebook.com/jan.dexter.23/', icon: 'fab fa-facebook-f', label: 'Facebook' },
  { href: 'https://instagram.com/jandexterdiaz', icon: 'fab fa-instagram', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/jan-dexter/', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
  { href: 'https://github.com/JanDexter', icon: 'fab fa-github', label: 'GitHub' }
];

const Hero = () => {
  const handleProjectsClick = (event) => {
    event.preventDefault();
    scrollToSection('projects');
  };

  return (
    <section id="home" className="relative bg-primary-blue overflow-hidden -mt-[5.625rem] pt-32 pb-24">
      <div className="absolute inset-0 opacity-40" aria-hidden="true">
        <div className="hero-blur hero-blur--one"></div>
        <div className="hero-blur hero-blur--two"></div>
      </div>

      <div className="max-w-[90em] mx-auto px-6 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-16 items-center">
          <div className="text-white space-y-8">
            <div>
              <h1 className="text-[3.25rem] leading-tight font-extrabold font-poppins">
                JAN DEXTER <br className="hidden sm:block" /> DIAZ
              </h1>
              <p className="text-lg font-montserrat text-white/80 mt-4 max-w-xl">
                Freelance Software Engineer, cloud enthusiast and digital artist crafting performant products enriched with visual storytelling.
                Currently based in Davao City, collaborating with startups, student organizations, and NGOs.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="group inline-flex items-center gap-3 rounded-full bg-primary-yellow text-text-dark font-poppins font-semibold px-6 py-3 text-sm uppercase tracking-[0.3em] shadow-[0_15px_25px_rgba(252,211,77,0.35)] transition-transform duration-300 hover:-translate-y-1"
              >
                View Projects
                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
              </a>
              <a
                href="mailto:diazjandexter@gmail.com"
                className="inline-flex items-center gap-3 rounded-full border border-white/50 px-6 py-3 font-montserrat text-sm uppercase tracking-[0.3em] hover:bg-white/10 transition"
              >
                Let's collaborate
                <i className="fas fa-star text-xs"></i>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur group hover:bg-white/15 transition">
                  <p className="text-3xl font-bold font-poppins">{stat.value}</p>
                  <p className="text-sm text-white/80 font-montserrat">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-primary-yellow hover:text-text-dark transition-all duration-300 hover:-translate-y-1"
                  aria-label={link.label}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="hero-photo-wrapper">
              <img
                className="hero-photo"
                src="/img/AWP-133 - Copy.JPG"
                alt="Jan Dexter N. Diaz"
              />
            </div>
            <div className="floating-card floating-card--primary">
              <p className="text-xs uppercase tracking-[0.4em] text-white/70">Current Focus</p>
              <p className="text-sm font-semibold leading-relaxed">
                Cloud Engineering &
                <span className="text-primary-yellow"> Embedded Systems</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

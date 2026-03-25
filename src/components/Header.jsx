import React, { useEffect, useState } from 'react';
import { scrollToSection } from '../utils/scrollToSection';
import ContactModal from './ContactModal';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'insights', label: 'Insights' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' }
];

const Header = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    scrollToSection(targetId);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('.dropdown-container')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, threshold: 0.3 }
    );

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <header className="fixed top-0 left-0 w-full z-40">
      <div className="max-w-[90em] mx-auto px-4 sm:px-8 lg:px-20">
        <div className="mt-6 flex items-center justify-between rounded-full bg-white/90 backdrop-blur-md border border-gray-200 shadow-sm px-6 py-3">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, 'home')}
            className="text-primary-blue font-poppins font-bold text-sm sm:text-base"
          >
            JD
          </a>
          <nav className="hidden md:flex gap-8 lg:gap-10 text-sm font-montserrat font-medium">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => handleNavClick(event, link.id)}
                className={`relative px-1 pb-1 transition-colors ${
                  activeSection === link.id ? 'text-primary-blue font-semibold' : 'text-text-dark hover:text-primary-blue'
                }`}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-primary-blue transition-all duration-300 ${
                    activeSection === link.id ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                ></span>
              </a>
            ))}
          </nav>
          <div className="md:hidden relative dropdown-container">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-semibold font-montserrat text-text-dark"
            >
              Menu
              <i className={`fas fa-caret-${isDropdownOpen ? 'up' : 'down'} transition-transform`}></i>
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white border border-gray-200 shadow-md overflow-hidden">
                {navLinks.filter(l => l.id !== 'home').map(({ id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(event) => handleNavClick(event, id)}
                    className={`block px-4 py-2 text-sm font-montserrat transition-colors ${
                      activeSection === id
                        ? 'bg-primary-blue/10 text-primary-blue font-semibold'
                        : 'text-text-dark hover:bg-gray-50'
                    }`}
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsContactOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-primary-yellow text-text-dark font-montserrat text-sm font-semibold tracking-wide px-4 py-2 transition-all duration-300 hover:-translate-y-0.5"
          >
            Let's Connect
            <i className="fas fa-arrow-up-right-from-square text-xs"></i>
          </button>
        </div>
      </div>
    </header>

    <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Header;

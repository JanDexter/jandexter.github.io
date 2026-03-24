import React, { useEffect, useState } from 'react';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.body.scrollHeight - window.innerHeight;
      const progress = maxHeight > 0 ? (scrolled / maxHeight) * 100 : 0;

      setIsVisible(scrolled > 320);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-40 group"
    >
      <div className="relative w-14 h-14">
        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="25" fill="none" stroke="#e5e7eb" strokeWidth="3" />
          <circle
            cx="28" cy="28" r="25"
            fill="none"
            stroke="#5883EF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 25}`}
            strokeDashoffset={`${2 * Math.PI * 25 * (1 - scrollProgress / 100)}`}
            className="transition-all duration-150"
          />
        </svg>
        <div className="absolute inset-[6px] rounded-full bg-primary-blue flex items-center justify-center text-white transition-transform duration-300 group-hover:-translate-y-0.5">
          <i className="fas fa-arrow-up" />
        </div>
      </div>
    </button>
  );
};

export default ScrollToTopButton;

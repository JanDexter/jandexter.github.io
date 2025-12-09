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
      <div
        className="w-14 h-14 rounded-full bg-white/70 backdrop-blur-lg shadow-[0_15px_35px_rgba(34,31,140,0.2)] border border-white/60 p-[6px] transition-transform duration-300 group-hover:-translate-y-1"
        style={{
          background: `conic-gradient(#FCD34D ${scrollProgress}%, rgba(255,255,255,0.3) ${scrollProgress}%)`
        }}
      >
        <div className="w-full h-full rounded-full bg-primary-blue flex items-center justify-center text-white">
          <i className="fas fa-arrow-up" />
        </div>
      </div>
    </button>
  );
};

export default ScrollToTopButton;

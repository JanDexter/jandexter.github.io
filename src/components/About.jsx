import React, { useState } from 'react';
import { scrollToSection } from '../utils/scrollToSection';
import slide1 from '../../img/slideshow/IMG_1929.jpg';
import slide2 from '../../img/slideshow/IMG_1943.jpg';
import slide3 from '../../img/slideshow/IMG_9018.JPG';
import slide4 from '../../img/slideshow/_DSC6081.JPG';
import slide5 from '../../img/slideshow/_DSC6623.JPG';
import slide6 from '../../img/slideshow/_MG_2560.jpg';

const focusAreas = [
  'Product-minded full-stack engineering',
  'Rapid prototyping and visual systems thinking',
  'Leadership across student tech organizations',
  'Human-centered UI/UX storytelling'
];

const impactHighlights = [
  { label: 'Process hours automated', value: '180+', detail: 'per quarter for ops partners' },
  { label: 'Software solutions shipped', value: '15', detail: 'custom platforms, portals, and automations' },
  { label: 'Communities grown', value: '3', detail: 'student-led orgs and NGO cohorts' }
];

const collaborationModes = [
  'Fractional product / engineering leadership',
  'Roadmapping and architecture workshops',
  'Design × engineering pairing sessions',
  'Shipping sprints for automation and tooling'
];

const aboutSlides = [
  { image: slide1, imageAlt: 'Slide 1' },
  { image: slide2, imageAlt: 'Slide 2' },
  { image: slide3, imageAlt: 'Slide 3' },
  { image: slide4, imageAlt: 'Slide 4' },
  { image: slide5, imageAlt: 'Slide 5' },
  { image: slide6, imageAlt: 'Slide 6' }
];

const About = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (direction) => {
    setActiveSlide((prev) => {
      if (direction === 'next') {
        return (prev + 1) % aboutSlides.length;
      }
      return (prev - 1 + aboutSlides.length) % aboutSlides.length;
    });
  };

  // Auto-advance slideshow every 5 seconds
  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % aboutSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleMoreSkills = (event) => {
    event.preventDefault();
    scrollToSection('skills');
  };

  return (
    <section id="about" className="bg-bg-cream pt-24 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <div className="flex flex-col gap-3 mb-8">
          <p className="text-sm font-semibold tracking-[0.4em] uppercase text-primary-blue font-montserrat">About Me</p>
          <h2 className="text-3xl font-bold text-text-dark font-poppins">
            Building delightful systems that blend engineering rigor with visual craft.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] items-stretch">
          <article className="interactive-card h-full flex flex-col">
            <div className="relative -mx-8 -mt-8 mb-6 aspect-[4/3] overflow-hidden rounded-t-[2rem]">
              {aboutSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === activeSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => goToSlide('prev')}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-text-dark w-9 h-9 flex items-center justify-center backdrop-blur hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue z-20"
                aria-label="Previous spotlight"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              <button
                type="button"
                onClick={() => goToSlide('next')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-text-dark w-9 h-9 flex items-center justify-center backdrop-blur hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue z-20"
                aria-label="Next spotlight"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
            <p className="text-base text-text-dark/90 leading-[1.9] font-montserrat">
              I'm JD  a developer, illustrator, and community builder. I thrive in the sweet spot between product thinking and execution,
              building and selling the software solutions teams actually run on instead of static playbooks. My work spans full-stack development, operational automation, and creative & executive leadership for communities and NGOs.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-start gap-3 font-montserrat text-sm text-text-dark/80">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary-blue"></span>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col h-full">
            <aside className="rounded-3xl bg-primary-blue text-white p-8 shadow-[0_20px_40px_rgba(34,31,140,0.3)] flex flex-col gap-6 h-full">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/70">Beyond the resume</p>
                <p className="text-2xl font-semibold font-poppins">How I plug into teams</p>
              </div>
              <div className="space-y-5 flex-1">
                <div className="rounded-2xl border border-white/20 p-5">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70 mb-4">Impact snapshots</p>
                  <div className="grid grid-cols-2 gap-4">
                    {impactHighlights.map((item) => (
                      <div key={item.label}>
                        <p className="text-2xl font-bold font-poppins">{item.value}</p>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/70">{item.label}</p>
                        <p className="text-[0.75rem] text-white/70">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/20 p-5">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70 mb-4">Collaboration modes</p>
                  <ul className="space-y-3">
                    {collaborationModes.map((mode) => (
                      <li key={mode} className="flex items-start gap-3 text-sm font-montserrat">
                        <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary-yellow"></span>
                        {mode}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/20 p-5">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/70 mb-4">Key stats</p>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold font-poppins mb-1">18+</p>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-white/70 leading-tight">Builds launched</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold font-poppins mb-1">12</p>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-white/70 leading-tight">Leadership roles</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold font-poppins mb-1">~2h</p>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-white/70 leading-tight">Response time</p>
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleMoreSkills}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-yellow text-text-dark font-montserrat text-xs font-semibold uppercase tracking-[0.4em] px-5 py-3 shadow-[0_15px_30px_rgba(252,211,77,0.35)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                See working style
                <i className="fas fa-arrow-right text-xs"></i>
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

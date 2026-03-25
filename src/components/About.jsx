import React, { useState } from 'react';

const focusAreas = [
  'Product-minded full-stack engineering',
  'Rapid prototyping and visual systems thinking',
  'Leadership across student tech organizations',
  'Human-centered UI/UX storytelling'
];

const aboutSlides = [
  { image: '/img/slideshow/IMG_1929.jpg', imageAlt: 'Slide 1' },
  { image: '/img/slideshow/IMG_1943.jpg', imageAlt: 'Slide 2' },
  { image: '/img/slideshow/IMG_9018.JPG', imageAlt: 'Slide 3' },
  { image: '/img/slideshow/_DSC6081.JPG', imageAlt: 'Slide 4' },
  { image: '/img/slideshow/_DSC6623.JPG', imageAlt: 'Slide 5' },
  { image: '/img/slideshow/_MG_2560.jpg', imageAlt: 'Slide 6' }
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

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % aboutSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="relative bg-bg-cream pt-24 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <div className="flex flex-col gap-3 mb-8">
          <p className="text-sm font-semibold tracking-[0.4em] uppercase text-primary-blue font-montserrat">About Me</p>
          <h2 className="text-3xl font-bold text-text-dark font-poppins">
            Building delightful systems that blend engineering rigor with visual craft.
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden grid lg:grid-cols-[1fr_1fr] items-stretch">
          <div className="relative aspect-square bg-gray-50">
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
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-text-dark w-9 h-9 flex items-center justify-center hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue z-20"
              aria-label="Previous slide"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button
              type="button"
              onClick={() => goToSlide('next')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 text-text-dark w-9 h-9 flex items-center justify-center hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue z-20"
              aria-label="Next slide"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
              {aboutSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    index === activeSlide ? 'bg-white w-4' : 'bg-white/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="p-8 lg:p-10 flex flex-col justify-center gap-6">
            <p className="text-lg text-text-dark leading-[1.85] font-montserrat">
              I'm <span className="font-bold text-primary-blue">JD</span> — a developer, illustrator, and community builder. I thrive in the sweet spot between{' '}
              <span className="font-semibold text-text-dark">product thinking</span> and{' '}
              <span className="font-semibold text-text-dark">execution</span>,
              building and selling the software solutions teams actually run on instead of static playbooks.
            </p>
            <p className="text-sm text-text-dark/60 leading-relaxed font-montserrat">
              My work spans full-stack development, operational automation, and creative & executive leadership for communities and NGOs.
            </p>
            <div className="w-12 h-px bg-primary-blue/30"></div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-start gap-3 font-montserrat text-sm text-text-dark/80">
                  <span className="mt-1.5 inline-flex h-1.5 w-1.5 rounded-full bg-primary-blue shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

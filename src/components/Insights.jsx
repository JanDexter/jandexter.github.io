import React from 'react';

const talks = [
  {
    title: 'The Cost of Curiosity: The Privilege of High-Performance Computing',
    event: 'IT Week 2026 Lightning Talk',
    venue: 'Ateneo de Davao',
    date: 'March 2026',
    tag: 'Talk',
    description:
      'A lightning talk exploring the resources, infrastructure, and opportunities that enable access to high-performance computing — and why curiosity alone isn\'t always enough without the right privilege to back it.',
  },
  {
    title: 'Design Systems Efficiency Without Losing Creativity',
    event: 'Build Forward 2025',
    community: 'SAMAHAN Systems Development',
    date: '2025',
    tag: 'Talk',
    description:
      'A session on how to harness the power of Figma and structured design systems to build faster and more consistently, without sacrificing the creative flexibility that makes great products stand out.',
  },
  {
    title: 'Design That Delivers: Inbox-Ready Emails Using MJML',
    event: 'PWA Pilipinas Davao 2025 Anniversary Meetup',
    date: 'August 2025',
    tag: 'Talk',
    description:
      'An introduction to MJML as a framework for crafting responsive, cross-client HTML emails — covering why email design is uniquely challenging and how MJML bridges the gap between design intent and inbox reality.',
  },
  {
    title: 'How to Start Your Own Projects?',
    event: 'ACCESS General Assembly 2024',
    date: 'October 2024',
    tag: 'Talk',
    description:
      'A practical talk for students on breaking the inertia of starting personal projects — from finding an idea worth building to shipping something real, drawing from personal experience in side projects and open-source work.',
  },
];

const Insights = () => {
  return (
    <section id="insights" className="bg-bg-section pt-16 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-text-dark font-poppins">Insights</h2>
        <p className="text-text-dark/70 font-montserrat mt-2 mb-8 max-w-3xl">
          Speaking engagements and talks where I've shared ideas and learned from great communities.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {talks.map((talk, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center rounded-full bg-primary-blue/10 text-primary-blue px-3 py-1 text-xs font-semibold font-montserrat uppercase tracking-wide">
                  {talk.tag}
                </span>
                <span className="text-xs text-text-dark/50 font-montserrat">{talk.date}</span>
              </div>
              <h3 className="text-lg font-bold text-text-dark font-poppins leading-snug">
                {talk.title}
              </h3>
              <p className="text-xs font-semibold font-montserrat text-primary-blue uppercase tracking-wide">
                {talk.event}
                {talk.venue && ` — ${talk.venue}`}
                {talk.community && ` • ${talk.community}`}
              </p>
              <p className="text-sm text-text-dark/75 font-montserrat leading-relaxed">
                {talk.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;

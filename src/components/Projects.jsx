import React, { useMemo, useState } from 'react';

const filters = ['All', 'Client Work', 'Open Source', 'Automation', 'UI/UX', 'Personal Project'];

const projectsData = [
  {
    title: 'Odoo Hotel Addon',
    url: 'https://github.com/JanDexter/Odoo-hotel-addon',
    description:
      'Developed an Odoo module covering reservations, billing, inventory, and customer success workflows with custom dashboards.',
    category: 'Open Source',
    stack: ['Python', 'Odoo', 'PostgreSQL'],
    cover: null
  },
  {
    title: 'Co-Workspace and Study Hub Reservation System',
    url: null,
    description:
      'Full reservation experience with payment gateway, Google sign-in, MFA, offline support, analytics, Wi-Fi credential issuance, and admin dashboards.',
    category: 'Client Work',
    stack: ['Laravel', 'Vue', 'MySQL', 'Tailwind'],
    cover: '/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8752).png'
  },
  {
    title: 'AutoTech Redesign',
    url: 'https://www.figma.com/design/h8LNYZGNU4dioTohQEZDjn/AutoTech?node-id=1-236&t=xKg6DCoIliRVbqgb-1',
    description:
      'Complete UI/UX redesign of an automotive platform, focusing on modern aesthetics and improved user experience.',
    category: 'UI/UX',
    stack: ['Figma', 'UI Design', 'UX Research'],
    cover: '/img/project images/AutoTech/AutoTech Dashboard.png'
  },
  {
    title: 'Co-Z',
    url: 'https://www.figma.com/design/l4y9AdatUEuo3qbfOlxMen/Co-Z-Design?node-id=298-6839&t=jElQTgqorfPwk48s-1',
    description:
      'Design system and user interface for a collaborative workspace platform, emphasizing intuitive navigation and modern design patterns.',
    category: 'UI/UX',
    stack: ['Figma', 'UI Design', 'Design Systems'],
    cover: '/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8921).png'
  },
  {
    title: 'P&G Rebrand and Redesign',
    url: 'https://www.figma.com/design/wZJiMcNDfI7XAlp1qXxvqH/PG?node-id=161-328&t=Dy37BZO3qyrsYG8n-1',
    description:
      'Comprehensive rebranding and redesign project featuring modern visual identity and enhanced user experience.',
    category: 'UI/UX',
    stack: ['Figma', 'Branding', 'UI Design'],
    cover: '/img/project images/PG/PG-HOME-hero.png'
  },
  {
    title: 'Automatic Invoice Generator',
    url: null,
    description: 'Automated invoice creation and email dispatch for tournaments using Google Workspace automations.',
    category: 'Automation',
    stack: ['Apps Script', 'Gmail API'],
    cover: null
  },
  {
    title: 'Week0 Weekly Schedule Designer',
    url: 'https://week0-design.vercel.app',
    description: 'Week0 (pronounced as Week-Ko) is an ongoing personal project that transforms boring calendar data into aesthetic, high-resolution wallpapers. It allows users to import .ics files or manually enter their weekly routine, customize fonts, colors, and backgrounds, and then exports perfectly formatted graphics that automatically reflow to fit any device—from Instagram Stories to Desktop monitors.',
    category: 'Personal Project',
    stack: ['React', 'Tailwind CSS', 'HTML5 Canvas'],
    cover: '/img/project images/Week0/Screenshot 2025-12-08 220717.png'
  }
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="bg-bg-cream pt-16 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-text-dark font-poppins">Projects</h2>
        <p className="text-text-dark/70 font-montserrat mt-2 mb-8">
          A few highlights that showcase how I blend product, engineering, and operations work.
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full border text-sm font-montserrat transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary-blue text-white border-primary-blue shadow-[0_15px_25px_rgba(34,31,140,0.2)]'
                  : 'border-text-dark/20 text-text-dark/70 hover:border-primary-blue hover:text-primary-blue'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="group h-full rounded-3xl bg-white border border-primary-blue/10 shadow-[0_18px_40px_rgba(34,31,140,0.08)] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-primary-blue/50 hover:shadow-[0_25px_45px_rgba(34,31,140,0.18)]"
            >
              {project.cover ? (
                <div className="w-full h-48 bg-gradient-to-br from-primary-blue/10 via-white/30 to-primary-yellow/30">
                  <img
                    src={project.cover}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gradient-to-br from-primary-blue/10 via-primary-blue/5 to-primary-yellow/10 flex items-center justify-center">
                  <i className="fas fa-code text-6xl text-primary-blue/20"></i>
                </div>
              )}

              <div className="p-8 flex flex-col gap-5 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-text-dark font-poppins leading-tight">
                    {project.title}
                  </h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-blue hover:text-dark-blue transition-colors"
                      aria-label={`Open ${project.title}`}
                    >
                      <i className="fas fa-arrow-up-right-from-square"></i>
                    </a>
                  )}
                </div>
                <p className="text-text-dark font-montserrat text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.stack.map((tech) => (
                    <span
                      key={`${project.title}-${tech}`}
                      className="px-3 py-1 rounded-full bg-primary-blue/5 text-primary-blue text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

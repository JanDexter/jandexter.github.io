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
    title: 'UniVents',
    url: null,
    description:
      'All-in-one university events platform with attendance tracking, event registration, and an integrated attendance system — deployed on the university\'s own server infrastructure.',
    category: 'Client Work',
    stack: ['Full-Stack', 'Server'],
    cover: null
  },
  {
    title: 'Odoo AI Invoice Extractor',
    url: null,
    description:
      'Odoo ERP module that uses AI to automatically extract and populate invoice data from uploaded documents, eliminating manual data entry and reducing processing time.',
    category: 'Automation',
    stack: ['Python', 'Odoo', 'PostgreSQL'],
    cover: null
  },
  {
    title: 'istorya',
    url: null,
    description:
      'A local-first AI chatbot powered by open-source LLMs — runs entirely on-device for full privacy, with a clean interface designed to be approachable for non-technical users. Currently in development.',
    category: 'Personal Project',
    stack: ['Flutter', 'LLMs'],
    cover: null
  },
  {
    title: "Tina's Wellness Clinic Web App",
    url: null,
    description:
      'Client-facing web application for an aesthetics clinic, featuring appointment booking and management tools that streamline the scheduling experience for both staff and patients.',
    category: 'Client Work',
    stack: ['Full-Stack', 'Web'],
    cover: null
  },
  {
    title: 'SAMAHAN SYSDEV Website',
    url: null,
    description:
      'Official website for the SAMAHAN Systems Development organization. Led the end-to-end UI/UX design and front-end development to establish a cohesive digital presence for the org.',
    category: 'Client Work',
    stack: ['Figma', 'UI/UX', 'Front-End'],
    cover: null
  },
  {
    title: 'DeMilked Website Redesign',
    url: null,
    description:
      'High-fidelity Figma redesign of the DeMilked website, focusing on improved visual hierarchy, cleaner content layout, and a more intuitive user flow for creative content discovery.',
    category: 'UI/UX',
    stack: ['Figma', 'Branding'],
    cover: null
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
          7+ products shipped across web, automation, UI/UX, and open source.
        </p>

        <div className="flex flex-wrap gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full border text-sm font-montserrat transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary-blue text-white border-primary-blue'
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
              className="group h-full rounded-3xl bg-white border border-gray-200 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
            >
              {project.cover ? (
                <div className="w-full h-48 bg-gray-50">
                  <img
                    src={project.cover}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-50 flex items-center justify-center">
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

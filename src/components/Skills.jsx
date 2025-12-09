import React from 'react';

const skillCategories = [
  {
    title: 'Programming Languages',
    items: [
      { label: 'Python', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { label: 'C++', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { label: 'Java', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { label: 'JavaScript', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { label: 'Kotlin', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' }
    ]
  },
  {
    title: 'Web & Mobile Development',
    items: [
      { label: 'Flutter', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { label: 'HTML', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { label: 'CSS', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { label: 'MySQL', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { label: 'React Native', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' }
    ]
  },
  {
    title: 'Design & UI/UX',
    items: [
      { label: 'Figma', iconSrc: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { label: 'Adobe Photoshop', iconSrc: '/img/photoshop.png' },
      { label: 'Adobe Illustrator', iconSrc: '/img/illustrator.png' },
      { label: 'Adobe After Effects', iconSrc: '/img/after-effects.png' },
      { label: 'Blender', iconSrc: '/img/blender-2.svg' }
    ]
  },
  {
    title: 'Other Skills',
    items: [
      {
        label: 'Leadership',
        icon: (
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        )
      },
      {
        label: 'Project Management',
        icon: (
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
          </svg>
        )
      },
      {
        label: 'Problem Solving',
        icon: (
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        )
      },
      {
        label: 'Research',
        icon: (
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        )
      },
      {
        label: 'Time Management',
        icon: (
          <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
          </svg>
        )
      }
    ]
  }
];

const capabilityGroups = [
  {
    title: 'Data Analysis & Visualization',
    details: 'R, Excel, Power BI, Python',
    description: 'Translate complex datasets into visuals stakeholders can ship on.'
  },
  {
    title: 'Programming',
    details: 'Java, Python, C++',
    description: 'Well-structured, testable code across compiled and interpreted stacks.'
  },
  {
    title: 'DevOps & CI/CD',
    details: 'Docker, GitHub Actions, Git',
    description: 'Automation pipelines that keep releases fast and reliable.'
  },
  {
    title: 'Web Development',
    details: 'ReactJS, Tailwind CSS, VueJS, Laravel, Flask',
    description: 'Design systems and full-stack experiences optimized for speed.'
  },
  {
    title: 'Database Management',
    details: 'SQL (MySQL, PostgreSQL), MongoDB, Firebase, Supabase',
    description: 'Schema design, migrations, and secure data flows.'
  },
  {
    title: 'Server Management',
    details: 'Linux Server, Google Cloud',
    description: 'Provisioning and monitoring to keep services healthy.'
  },
  {
    title: 'Graphic Design',
    details: 'Figma, Branding, Adobe CC, Affinity, Canva',
    description: 'Visual direction that keeps products consistent and premium.'
  },
  {
    title: 'Project & Event Management',
    details: null,
    description: 'Large-scale student events and product roadmaps delivered end-to-end.'
  },
  {
    title: 'Public Speaking & Representation',
    details: null,
    description: 'Advocacy, tech evangelism, and community presenting.'
  },
  {
    title: 'Leadership & Team Collaboration',
    details: null,
    description: 'Leading cross-functional student orgs through clarity and empathy.'
  },
  {
    title: 'Communication Skills',
    details: null,
    description: 'Documentation-first approach with async updates.'
  },
  {
    title: 'Adaptability & Lifelong Learning',
    details: null,
    description: 'Rapidly adopting new frameworks through deliberate practice.'
  }
];

const Skills = () => {
  return (
    <section id="skills" className="bg-bg-cream pt-16 pb-20">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-text-dark font-poppins">Skills & Abilities</h2>
        <p className="text-text-dark/70 font-montserrat mt-2">
          A blend of technical expertise, creative direction, and leadership strengths I bring to every project.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="rounded-2xl bg-white border border-primary-blue/10 shadow-[0_12px_30px_rgba(34,31,140,0.08)] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_45px_rgba(34,31,140,0.16)]"
            >
              <h3 className="text-xl font-bold text-text-dark font-poppins text-center mb-6">
                {category.title}
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-y-6 gap-x-4 justify-items-center">
                {category.items.map((skill, idx) => (
                  <div
                    key={`${category.title}-${skill.label}-${idx}`}
                    className="flex flex-col items-center text-center gap-2 transition-transform duration-300 hover:-translate-y-1"
                  >
                    {skill.iconSrc ? (
                      <img
                        src={skill.iconSrc}
                        alt={skill.label}
                        className="w-12 h-12 object-contain drop-shadow-sm"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-12 h-12 text-primary-blue">{skill.icon}</div>
                    )}
                    <span className="text-sm font-montserrat text-text-dark/90 leading-tight">
                      {skill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-bold text-text-dark font-poppins uppercase tracking-wide mb-4">
            Skills & Abilities Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilityGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl bg-white border border-primary-blue/15 p-6 shadow-[0_8px_24px_rgba(34,31,140,0.08)]"
              >
                <p className="font-poppins text-base font-semibold text-text-dark">
                  {group.title}
                </p>
                <p className="font-montserrat text-sm text-text-dark/70 mt-2">
                  {group.description}
                </p>
                {group.details && (
                  <p className="font-montserrat text-xs mt-4 bg-primary-blue/5 text-primary-blue rounded-xl px-3 py-2">
                    {group.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

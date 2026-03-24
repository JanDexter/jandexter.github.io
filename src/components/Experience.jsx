import React from 'react';

const professionalExperience = [
  { period: "2020-Present", role: "Freelance Graphic Designer" },
  { period: "2020-Present", role: "Freelance Digital Illustrator" },
  { period: "2021-2025", role: "Freelance Data Analyst" },
  { period: "2025-Present", role: "Freelance Software Engineer" }
];

const adduExperience = [
  { period: "2026-Present", role: "Cloud Club Lead, AWS Learning Club - ACCESS" },
  { period: "2026-Present", role: "Executive Vice President, Ateneo Circle of Computer Enthusiasts for Study and Success (ACCESS)" },
  { period: "2026-Present", role: "DevOps Engineer, SAMAHAN Systems Development (SYSDEV)" },
  { period: "2025-2026", role: "President, Ateneo Circle of Computer Enthusiasts for Study and Success (ACCESS)" },
  { period: "2025-2026", role: "Academic Affairs Head, Computer Studies Student Executive Council" },
  { period: "2025-2026", role: "Creatives Head, SAMAHAN Systems Development (SYSDEV)" },
  { period: "2025-2026", role: "UX Designer, SAMAHAN Systems Development (SYSDEV)" },
  { period: "2024-2025", role: "External Vice President, Ateneo Circle of Computer Enthusiasts for Study and Success (ACCESS)" },
  { period: "2024-2025", role: "Graphic Designer and DevOps Engineer, SAMAHAN Systems Development (SYSDEV)" },
  { period: "2024-2025", role: "Computer Studies Cluster Consul, PIGLASAPAT" },
  { period: "2024-2025", role: "Member, Ateneo de Davao Mathematics Society (AdDaMS)" },
  { period: "2023-2025", role: "Member, Computer Studies Student Executive Council Pixelshot (Creatives)" },
  { period: "2024", role: "Junior Facilitator, Ateneo First Year Onboarding Program (AFYOP)" },
  { period: "2023-2024", role: "Creatives Committee Member, Ateneo Circle of Computer Enthusiasts for Study and Success (ACCESS)" }
];

const admuExperience = [
  { period: "2022", role: "Member, Computer Society of the Ateneo" },
  { period: "2022", role: "Member, Google Developers Student Club - Loyola" },
  { period: "2022", role: "Member, Loyola Gaming" }
];

const externalOrgs = [
  { period: "2025-Present", role: "Content and Documentation Lead, PWA Pilipinas - Davao" },
  { period: "2025", role: "Lead Copywriter and Marketing Volunteer, Google Developer Group Davao" },
  { period: "2025", role: "Probe Lead (Communications), NASA Space Apps Challenge Davao" },
  { period: "2022-2023", role: "Memberships Committee Member, Youth Advocates for Climate Action Philippines" },
  { period: "2021-2022", role: "Member, kowd.dev" }
];

const pshsExperience = [
  { period: "2019-2022", role: "Commission Head for Media Arts, Student Alliance" },
  { period: "2019-2021", role: "Competitive Programmer, National Olympiad in Informatics" },
  { period: "2019-2020", role: "Media Arts Head, Film Society" },
  { period: "2019-2020", role: "Writer and Video Editor, TV Broadcasting Club" },
  { period: "2019-2020", role: "Member, UNESCO" },
  { period: "2018-2020", role: "Member, PSHS-SRC Chorale" },
  { period: "2018-2019", role: "Business Manager, Syntactically United Developers' Organization (SUDO)" },
  { period: "2016-2018", role: "Member, Math Club" }
];

const TimelineSection = ({ title, data }) => (
  <div className="mt-8">
    <h3 className="text-lg font-bold text-text-dark font-poppins tracking-wide uppercase mb-3">
      {title}
    </h3>
    <div className="rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden">
      {data.map((item, index) => (
        <div
          key={index}
          className={`group grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-4 md:gap-8 px-6 md:px-10 py-4 transition-all duration-300 hover:bg-primary-blue/5 ${
            index !== data.length - 1 ? 'border-b border-text-dark/10' : ''
          }`}
        >
          <div className="font-bold text-text-dark font-montserrat uppercase tracking-wide text-sm">
            {item.period}
          </div>
          <div className="text-text-dark font-montserrat leading-relaxed">
            {item.role}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="bg-bg-cream pt-16 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-text-dark mb-2 font-poppins">
          Professional Experience & Organization Experience
        </h2>
        <p className="text-text-dark/70 font-montserrat mb-6">
          A snapshot of the leadership roles, freelance work, and community contributions I've held over the years.
        </p>

        <TimelineSection title="Professional Experience" data={professionalExperience} />
        <TimelineSection title="Ateneo de Davao University" data={adduExperience} />
        <TimelineSection title="Ateneo de Manila University" data={admuExperience} />
        <TimelineSection title="External Organizations" data={externalOrgs} />
        <TimelineSection title="Philippine Science High School - SOCCSKSARGEN Region Campus" data={pshsExperience} />
      </div>
    </section>
  );
};

export default Experience;

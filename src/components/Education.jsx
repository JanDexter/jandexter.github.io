import React from 'react';

const educationData = [
  {
    period: "2023-Present",
    institution: "Ateneo de Davao University",
    degree: "Bachelor of Science in Computer Science"
  },
  {
    period: "2022",
    institution: "Ateneo de Manila University",
    degree: "Bachelor of Science in Computer Science"
  },
  {
    period: "2016-2022",
    institution: "Philippine Science High School - SOCCSKSARGEN Region Campus",
    degree: "With High Honors\nDirector's List\nExcellence Award in Computer Science"
  }
];

const Education = () => {
  return (
    <section id="education" className="bg-bg-cream pt-16 pb-12">
      <div className="max-w-[90em] mx-auto px-6 lg:px-20">
        <h2 className="text-2xl font-bold text-text-dark mb-6 font-poppins">Education History</h2>

        <div className="rounded-2xl bg-white shadow-[0_12px_30px_rgba(34,31,140,0.08)] border border-primary-blue/10 overflow-hidden">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-4 md:gap-8 px-6 md:px-10 py-6 transition-all duration-300 hover:bg-primary-blue/5 ${
                index !== educationData.length - 1 ? 'border-b border-text-dark/10' : ''
              }`}
            >
              <div className="font-bold text-text-dark font-montserrat uppercase tracking-wide text-sm">
                {edu.period}
              </div>
              <div className="space-y-2 text-text-dark font-montserrat">
                <p className="text-lg font-semibold">{edu.institution}</p>
                <p className="leading-relaxed whitespace-pre-line">{edu.degree}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

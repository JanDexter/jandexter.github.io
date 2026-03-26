import { motion } from "motion/react";
import { useInView } from "./useInView";

const experienceGroups = [
  {
    title: "Professional Experience",
    entries: [
      { period: "2020-Present", role: "Freelance Graphic Designer" },
      { period: "2020-Present", role: "Freelance Digital Illustrator" },
      { period: "2021-2025", role: "Freelance Data Analyst" },
      { period: "2025-Present", role: "Freelance Software Engineer" },
    ],
  },
  {
    title: "Ateneo de Davao University",
    entries: [
      { period: "2026-Present", role: "Cloud Club Lead, AWS Learning Club - ACCESS" },
      { period: "2026-Present", role: "Executive Vice President, ACCESS" },
      { period: "2026-Present", role: "DevOps Engineer, SAMAHAN Systems Development (SYSDEV)" },
      { period: "2025-2026", role: "President, ACCESS" },
      { period: "2025-2026", role: "Academic Affairs Head, Computer Studies Student Executive Council" },
      { period: "2025-2026", role: "Creatives Head, SAMAHAN Systems Development (SYSDEV)" },
      { period: "2025-2026", role: "UX Designer, SAMAHAN Systems Development (SYSDEV)" },
      { period: "2024-2025", role: "External Vice President, ACCESS" },
    ],
  },
  {
    title: "External Organizations",
    entries: [
      { period: "2025-Present", role: "Content and Documentation Lead, PWA Pilipinas - Davao" },
      { period: "2025", role: "Lead Copywriter and Marketing Volunteer, Google Developer Group Davao" },
      { period: "2025", role: "Probe Lead (Communications), NASA Space Apps Challenge Davao" },
      { period: "2022-2023", role: "Memberships Committee Member, Youth Advocates for Climate Action Philippines" },
      { period: "2021-2022", role: "Member, kowd.dev" },
    ],
  },
];

export function ExperienceSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="experience" className="min-h-screen py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-16">
          <div className="inline-block bg-[#F7CC47] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">03 // EXPERIENCE</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Leadership and Professional Experience</h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {experienceGroups.map((group, i) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.12 }}
              className="bg-card border-3 border-primary p-5 shadow-[6px_6px_0px_0px_#1a1a1a]"
            >
              <h3 className="mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{group.title}</h3>
              <div className="space-y-3">
                {group.entries.map((entry) => (
                  <div key={`${group.title}-${entry.role}`} className="border-l-3 border-primary pl-3">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                      {entry.period}
                    </p>
                    <p className="text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{entry.role}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

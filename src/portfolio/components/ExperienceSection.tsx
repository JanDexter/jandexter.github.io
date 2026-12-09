import { motion } from "motion/react";
import { useInView } from "./useInView";
type ExperienceEntry = { period: string; role: string; highlights?: string[] };

const groupIds: Record<string, string> = {
  "Professional Experience": "professional-experience",
  "Volunteer Engineering": "volunteer-engineering",
  "Affiliations": "affiliations",
  "Earlier Roles": "earlier-roles",
};

const experienceGroups: { title: string; entries: ExperienceEntry[] }[] = [
  {
    title: "Professional Experience",
    entries: [
      {
        period: "Jul 2026 - Sep 2026",
        role: "Full Stack Product Engineer (Remote), Eulap",
        highlights: [
          "Partnered directly with PearlPay leadership to debug payment API edge cases and webhooks, resolving a launch blocker in 2 business days",
          "Engineered an Amazon Textract document-extraction fallback pipeline to keep user flows operational when third-party partner APIs failed",
          "Shipped end-to-end features across TypeScript, Node.js, and AWS serverless services in close collaboration with product and engineering leads",
        ],
      },
      {
        period: "May 2026 - Jul 2026",
        role: "Cloud Engineer Intern (Remote), Eulap",
        highlights: [
          "Architected a burst-tolerant distributed capacity platform using TypeScript, Node.js, AWS CDK, Aurora Serverless v2, and SQS",
        ],
      },
      {
        period: "Jan 2025 - Present",
        role: "Software Engineer (Freelance / Remote), Independent",
        highlights: [
          "Delivered 17+ production apps for global B2B clients with Next.js and FastAPI, migrating backends to AWS",
          "Apps sized for 2,000-10,000 concurrent users at 100-500 USD/month cloud cost per client",
        ],
      },
      {
        period: "Jan 2021 - Jul 2025",
        role: "Freelance Data Analyst, Independent",
        highlights: [
          "Extracted and processed raw genetic research data using Python to clean, format, and structure datasets for analysis in R",
          "Preprocessed large-scale research data by handling missing values, normalizing formats, and ensuring data integrity",
        ],
      },
      {
        period: "Oct 2021 - Mar 2022",
        role: "Big Data Analytics and Visualization Intern, PSHS-SRC",
        highlights: [
          "Supported data-driven decision-making for institutional stakeholders by transforming raw multi-sector data with advanced analytical techniques and visualizations to deliver strategic reporting dashboards",
        ],
      },
    ],
  },
  {
    title: "Volunteer Engineering",
    entries: [
      { period: "2026", role: "Cloud Club Lead, AWS Learning Club - ACCESS" },
      {
        period: "2026",
        role: "AWS Student Builder Group at Ateneo de Davao",
        highlights: [
          "Built and maintained a resource sharing system for items like calculators",
          "Built a highly scalable ticketing system that handles high traffic and concurrent bookings using DynamoDB and Lambda",
        ],
      },
      {
        period: "Apr 2026 - May 2026",
        role: "Lead Software Developer, QCSP",
        highlights: [
          "Led 10 developers to build, audit, and test a quantum computing LMS with RBAC, penetration tests, and load simulations",
        ],
      },
      {
        period: "Jun 2025 - Apr 2026",
        role: "Software Engineer / Product Manager, ACCESS",
        highlights: ["Ran 30+ user interviews and A/B tests; grew the product to 1,200 users"],
      },
      {
        period: "Jul 2024 - Present",
        role: "DevOps Infrastructure Engineer, SAMAHAN Systems Development",
        highlights: [
          "Run CI/CD and on-prem servers for 2 web apps serving about 7,000 users; shipped a ticketing system in 1-2 days with Terraform",
        ],
      },
    ],
  },
  {
    title: "Affiliations",
    entries: [
      { period: "2026", role: "SBG Leader, AWS Student Builder Group" },
      { period: "2026", role: "Organizer, AWS Student Community Day Mindanao" },
      { period: "2026", role: "Content and Documentation Lead, WebDavao" },
    ],
  },
  {
    title: "Earlier Roles",
    entries: [
      { period: "2020-2025", role: "Freelance Graphic Designer" },
      { period: "2020-2025", role: "Freelance Digital Illustrator" },
      { period: "2025-2026", role: "President, ACCESS" },
      { period: "2025-2026", role: "Academic Affairs Head, Computer Studies Student Executive Council" },
      { period: "2025-2026", role: "Creatives Head, SAMAHAN Systems Development (SYSDEV)" },
      { period: "2025-2026", role: "UX Designer, SAMAHAN Systems Development (SYSDEV)" },
      { period: "2024-2025", role: "External Vice President, ACCESS" },
      { period: "2025", role: "Lead Copywriter and Marketing Volunteer, Google Developer Group Davao" },
      { period: "2025", role: "Probe Lead (Communications), NASA Space Apps Challenge Davao" },
      { period: "2022-2023", role: "Memberships Committee Member, Youth Advocates for Climate Action Philippines" },
      { period: "2021-2022", role: "Member, kowd.dev" },
      { period: "2019-2021", role: "National Olympiad in Informatics Philippines Participant" },
    ],
  },
];

export function ExperienceSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="experience" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-16">
          <div className="inline-block bg-[#F7CC47] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">03 // EXPERIENCE</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Leadership and Professional Experience</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experienceGroups.map((group, i) => {
            const groupId = groupIds[group.title];
            return (
            <motion.article
              key={group.title}
              id={groupId}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.12 }}
              className="scroll-mt-8 bg-card border-3 border-primary p-5 shadow-[6px_6px_0px_0px_#1a1a1a]"
            >
              <h3 className="mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{group.title}</h3>
              <div className="space-y-3">
                {group.entries.map((entry) => (
                  <div key={`${group.title}-${entry.role}`} className="border-l-3 border-primary pl-3">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                      {entry.period}
                    </p>
                    <p className="text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{entry.role}</p>
                    {entry.highlights && (
                      <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {entry.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

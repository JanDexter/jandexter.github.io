import { motion } from "motion/react";
import { useInView } from "./useInView";
import { Logo } from "./Logo";

const institutionLogos: Record<string, string> = {
  "Ateneo de Davao University": "/logos/orgs/addu.png",
  "Ateneo de Manila University": "/logos/orgs/ateneo-manila-seal.png",
  "Philippine Science High School - SOCCSKSARGEN Region Campus": "/logos/orgs/pshs.svg",
};

const educationData: { period: string; institution: string; degree: string; note?: string }[] = [
  {
    period: "2023 - Expected 2027",
    institution: "Ateneo de Davao University",
    degree: "Bachelor of Science in Computer Science",
    note: "President's Lister · DOST-SEI Merit Scholar",
  },
  {
    period: "2022",
    institution: "Ateneo de Manila University",
    degree: "Bachelor of Science in Computer Science",
  },
  {
    period: "2016-2022",
    institution: "Philippine Science High School - SOCCSKSARGEN Region Campus",
    degree: "With High Honors | Director's List | Excellence Award in Computer Science",
  },
];

const certifications = [
  {
    period: "2026",
    title: "AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services",
    validationNumber: "50b62ca289b64147a21ef9f9027adf38",
  },
];

export function EducationSection() {
  const { ref, inView } = useInView(0.2);

  return (
    <section id="education" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-12">
          <div className="inline-block bg-[#FF3366] text-white border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">07 // EDUCATION</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Education and Certifications</h2>
        </motion.div>

        <div className="space-y-4">
          {educationData.map((item, i) => (
            <motion.article
              key={item.institution}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="bg-card border-3 border-primary p-5 shadow-[6px_6px_0px_0px_#1a1a1a] grid md:grid-cols-[170px_minmax(0,1fr)] gap-4"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                {item.period}
              </p>
              <div>
                <h3 className="flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{institutionLogos[item.institution] && <Logo src={institutionLogos[item.institution]} size={24} />}<span>{item.institution}</span></h3>
                <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.degree}</p>
                {item.note && (
                  <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.note}</p>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <h3 id="certifications" className="mt-10 mb-4 scroll-mt-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Certifications</h3>
        <div className="space-y-4">
          {certifications.map((cert) => (
            <article
              key={cert.title}
              className="bg-card border-3 border-primary p-5 shadow-[6px_6px_0px_0px_#1a1a1a] grid md:grid-cols-[170px_minmax(0,1fr)] gap-4"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                {cert.period}
              </p>
              <div>
                <h4 className="flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}><Logo src="/logos/aws.svg" size={24} /><span>{cert.title}</span></h4>
                <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{cert.issuer}</p>
                {cert.validationNumber && (
                  <p className="text-xs text-muted-foreground mt-2 break-all" style={{ fontFamily: "'Space Mono', monospace" }}>
                    Validation number: {cert.validationNumber}{" "}
                    <a href="https://aws.amazon.com/verification" target="_blank" rel="noreferrer noopener" className="block mt-1 underline underline-offset-4 hover:text-foreground">
                      Verify at aws.amazon.com/verification
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

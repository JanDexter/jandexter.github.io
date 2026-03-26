import { motion } from "motion/react";
import { useInView } from "./useInView";

const talks = [
  {
    title: "The Cost of Curiosity: The Privilege of High-Performance Computing",
    event: "IT Week 2026 Lightning Talk",
    date: "March 2026",
    venue: "Ateneo de Davao",
    description:
      "A lightning talk exploring the resources, infrastructure, and opportunities that enable access to high-performance computing and why curiosity alone is not always enough without the right privilege.",
  },
  {
    title: "Design Systems Efficiency Without Losing Creativity",
    event: "Build Forward 2025",
    date: "2025",
    venue: "SAMAHAN Systems Development",
    description:
      "A session on how to use Figma and structured design systems to build faster and more consistently without sacrificing creative flexibility.",
  },
  {
    title: "Design That Delivers: Inbox-Ready Emails Using MJML",
    event: "PWA Pilipinas Davao 2025 Anniversary Meetup",
    date: "August 2025",
    description:
      "An introduction to MJML for responsive, cross-client HTML emails and why email design needs framework-level thinking.",
  },
  {
    title: "How to Start Your Own Projects?",
    event: "ACCESS General Assembly 2024",
    date: "October 2024",
    venue: "ACCESS",
    description:
      "A practical student-focused talk on moving from idea to shipped project through small consistent execution.",
  },
];

export function InsightsSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="insights" className="min-h-screen py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-12">
          <div className="inline-block bg-[#00D4FF] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">04 // INSIGHTS</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Talks and Speaking Engagements</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {talks.map((talk, i) => (
            <motion.article
              key={talk.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="bg-card border-3 border-primary p-6 shadow-[6px_6px_0px_0px_#1a1a1a]"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                {talk.date}
              </p>
              <h3 className="mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{talk.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em]" style={{ fontFamily: "'Space Mono', monospace" }}>
                {talk.event}{talk.venue ? ` - ${talk.venue}` : ""}
              </p>
              <p className="mt-3 text-sm text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{talk.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

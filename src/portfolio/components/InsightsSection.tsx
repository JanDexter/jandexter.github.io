import { motion } from "motion/react";
import { useInView } from "./useInView";

type Talk = {
  title: string;
  event?: string;
  date: string;
  venue?: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

const talks: Talk[] = [
  {
    title: "Multi-Agentic Software Development with Kiro",
    event: "AWS Student Builder Group at AdDU",
    date: "November 2026",
    venue: "Supported by Kiro",
    description:
      "A hands-on workshop where newcomers built disaster-preparedness apps with a team of Kiro agents, deployed them on AWS, and pitched them.",
    image: "/talks/kiro.webp",
    imageAlt: "Participants at the Kiro multi-agent workshop",
  },
  {
    title: "Audio Intrusion Detection System on ESP32, Trained on SageMaker",
    event: "AWS Student Community Day Project Showcase",
    date: "November 2026",
    description:
      "A project showcase of an audio intrusion detection system that runs on an ESP32, with the model trained on Amazon SageMaker.",
    image: "/talks/aws student community day.jpg",
    imageAlt: "AWS Student Community Day project showcase",
  },
  {
    title: "Rapid Prototyping with MicroPython: I Built an Instant Camera Twice",
    event: "PyCon Davao 2026",
    date: "October 2026",
    description:
      "Lessons from building the same instant camera twice, and how MicroPython speeds up hardware prototyping.",
    image: "/talks/pycon davao.jpg",
    imageAlt: "Speaking at PyCon Davao 2026",
  },
  {
    title: "Surviving Traffic: Building Scalable Web Requests",
    event: "AWS Community Day Davao 2026",
    date: "September 2026",
    description:
      "Patterns for keeping web backends standing when traffic spikes: queues, connection pooling, caching, and load testing.",
    image: "/talks/aws community day.jpg",
    imageAlt: "Speaking at AWS Community Day Davao 2026",
  },
  {
    title: "What Happens When 1000 People Click at the Same Time?",
    event: "Paglambo 2026, PWA Pilipinas Davao Anniversary Meetup",
    date: "August 2026",
    description:
      "What race conditions look like in real apps and how to design requests that stay correct under concurrent load.",
    image: "/talks/paglambo-2026-web.jpg",
    imageAlt: "Holding certificates of appreciation in front of the Paglambo Anniversary Meetup screen",
  },
  {
    title: "Git Gud: Level Up Your Code",
    date: "August 2026",
    description: "A talk on leveling up the way you write and manage code.",
    image: "/talks/git gud.jpg",
    imageAlt: "Delivering the Git Gud talk",
  },
  {
    title: "The Cost of Curiosity: The Privilege of High-Performance Computing",
    event: "IT Week 2026 Lightning Talk",
    date: "March 2026",
    venue: "Ateneo de Davao",
    description:
      "A lightning talk exploring the resources, infrastructure, and opportunities that enable access to high-performance computing and why curiosity alone is not always enough without the right privilege.",
    image: "/talks/IT Week.jpg",
    imageAlt: "Delivering a lightning talk at IT Week 2026",
  },
  {
    title: "Design Systems Efficiency Without Losing Creativity",
    event: "Build Forward 2025",
    date: "2025",
    venue: "SAMAHAN Systems Development",
    description:
      "A session on how to use Figma and structured design systems to build faster and more consistently without sacrificing creative flexibility.",
    image: "/talks/build forward.jpg",
    imageAlt: "Speaking at Build Forward 2025",
  },
  {
    title: "Design That Delivers: Inbox-Ready Emails Using MJML",
    event: "PWA Pilipinas Davao 2025 Anniversary Meetup",
    date: "August 2025",
    description:
      "An introduction to MJML for responsive, cross-client HTML emails and why email design needs framework-level thinking.",
    image: "/talks/paglambo 2025.jpg",
    imageAlt: "Speaking at the PWA Pilipinas Davao 2025 Anniversary Meetup",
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
    <section id="insights" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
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
              className="bg-card border-3 border-primary shadow-[6px_6px_0px_0px_#1a1a1a] overflow-hidden"
            >
              {talk.image && (
                <img
                  src={encodeURI(talk.image)}
                  alt={talk.imageAlt ?? talk.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[16/9] object-cover object-[50%_30%] border-b-3 border-primary"
                />
              )}
              <div className="p-6">
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>
                {talk.date}
              </p>
              <h3 className="mt-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{talk.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em]" style={{ fontFamily: "'Space Mono', monospace" }}>
                {[talk.event, talk.venue].filter(Boolean).join(" - ")}
              </p>
              <p className="mt-3 text-sm text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{talk.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

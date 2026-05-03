import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useInView } from "./useInView";
import { ExternalLink, Github, ChevronRight, Code } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

const filters = ["All", "Client Work", "Open Source", "Automation", "UI/UX", "Data, Machine Learning, and AI", "Personal Project"];

const projects = [
  {
    id: 1,
    title: "Dengue Early Warning Predictor",
    tag: "Data, Machine Learning, and AI",
    description:
      "Predicts weekly dengue cases per province using a LightGBM model trained on historical cases and weather data, then publishes 8-week forecasts with confidence intervals in a Nuxt 3 dashboard.",
    tech: ["Python", "LightGBM", "ETL", "NASA POWER", "Time Series", "Nuxt 3", "Chart.js"],
    url: "https://dengue-warning-region12-philippines.vercel.app",
    cover: "/img/project images/denguewarning/Screenshot (9333).png",
    color: "#00D4FF",
  },
  {
    id: 2,
    title: "Mapping Academic Dishonesty",
    tag: "Data, Machine Learning, and AI",
    description:
      "Interactive Streamlit data analytics project for exploring and visualizing academic dishonesty patterns and related data.",
    tech: ["Streamlit", "Python", "Data Visualization"],
    url: "https://mappingacademicdishonesty.streamlit.app",
    cover: "/img/project images/Mapping/Screenshot (9314).png",
    color: "#00D4FF",
  },
  {
    id: 3,
    title: "QCSP Learning Management System",
    tag: "Client Work",
    description: "LMS for the Quantum Computing Society of the Philippines Lecture Series.",
    tech: ["LMS", "Education", "Web"],
    url: "https://learn.qcsp.ph",
    cover: "/img/project images/QCSP LMS/Screenshot (9318).png",
    color: "#A855F7",
  },
  {
    id: 16,
    title: "Decus",
    tag: "Personal Project",
    description:
      "Gamified microcredential platform built with Flutter and the Sui ecosystem, architected for scalable badge issuance and on-chain verification. 2nd place, Sui Builders Program.",
    tech: ["Flutter", "Sui", "Web3"],
    url: null,
    cover: "/img/project images/decus/fe56e0d0-f11e-4aab-a899-531d2f4d7d3b.jfif",
    color: "#FF3366",
  },
  {
    id: 4,
    title: "SAMAHAN SYSDEV Website",
    tag: "Client Work",
    description:
      "Official website for SAMAHAN Systems Development. Designed end-to-end UI/UX design.",
    tech: ["Figma", "UI/UX"],
    url: "https://samahan.addu.edu.ph/sysdev",
    cover: "/img/project images/sysdev/Screenshot (9317).png",
    color: "#A855F7",
  },
  {
    id: 5,
    title: "ACCESS Academic Archive",
    tag: "Client Work",
    description:
      "Academic archive website for ACCESS (Ateneo Circle of Computer Enthusiasts for Study and Success).",
    tech: ["Web", "Archive", "Academic", "AWS"],
    url: null,
    cover: "/img/project images/access/Frame 14.png",
    color: "#00D4FF",
  },
  {
    id: 15,
    title: "Papyr",
    tag: "Personal Project",
    description: "Papyr is a native desktop application for researchers and academic writers.",
    tech: ["In Progress", "Personal Project", "AWS"],
    url: null,
    cover: "/img/project images/Papyr/Screenshot (9298).png",
    color: "#A855F7",
  },
  {
    id: 6,
    title: "AutoTech Redesign",
    tag: "UI/UX",
    description: "Complete UI/UX redesign of an automotive platform, focusing on modern aesthetics and improved user experience.",
    tech: ["Figma", "UI Design", "UX Research"],
    url: "https://www.figma.com/design/h8LNYZGNU4dioTohQEZDjn/AutoTech?node-id=1-236&t=xKg6DCoIliRVbqgb-1",
    cover: "/img/project images/AutoTech/AutoTech Dashboard.png",
    color: "#FF3366",
  },
  {
    id: 7,
    title: "Co-Z",
    tag: "UI/UX",
    description: "Design system and user interface for a collaborative workspace platform, emphasizing intuitive navigation and modern design patterns.",
    tech: ["Figma", "UI Design", "Design Systems"],
    url: "https://www.figma.com/design/l4y9AdatUEuo3qbfOlxMen/Co-Z-Design?node-id=298-6839&t=jElQTgqorfPwk48s-1",
    cover: "/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8921).png",
    color: "#FFB800",
  },
  {
    id: 8,
    title: "P&G Rebrand and Redesign",
    tag: "UI/UX",
    description: "Comprehensive rebranding and redesign project featuring modern visual identity and enhanced user experience. This is a project for my Event-Driven Programming class.",
    tech: ["Figma", "Branding", "UI Design"],
    url: "https://www.figma.com/design/wZJiMcNDfI7XAlp1qXxvqH/PG?node-id=161-328&t=Dy37BZO3qyrsYG8n-1",
    cover: "/img/project images/PG/PG-HOME-hero.png",
    color: "#A855F7",
  },
  {
    id: 9,
    title: "DeMilked Website Redesign",
    tag: "UI/UX",
    description:
      "High-fidelity Figma redesign focused on improved visual hierarchy, cleaner layouts, and intuitive flow.",
    tech: ["Figma", "Branding"],
    url: null,
    cover: "/img/project images/demilked/Desktop - 1.png",
    color: "#C8FF00",
  },
  {
    id: 10,
    title: "Co-Workspace and Study Hub Reservation System",
    tag: "Client Work",
    description:
      "Full reservation experience with payment gateway, Google sign-in, MFA, offline support, analytics, Wi-Fi credential issuance, and admin dashboards.",
    tech: ["Laravel", "Vue", "MySQL", "Tailwind", "GCP"],
    url: null,
    cover: "/img/project images/Co-Workspace and Study Hub Reservation System/Screenshot (8752).png",
    color: "#00D4FF",
  },
  {
    id: 11,
    title: "UniVents",
    tag: "Client Work",
    description:
      "All-in-one university events platform with attendance tracking, event registration, and an integrated attendance system deployed on the university's own server infrastructure.",
    tech: ["Flutter", "Multiplatform", "Full-Stack", "Server"],
    url: null,
    cover: "/img/project images/UniVents/Screenshot (9094).png",
    color: "#C8FF00",
  },
  {
    id: 12,
    title: "Tina's Wellness Service Web App",
    tag: "Client Work",
    description:
      "Client-facing web application for an aesthetics and wellness service, featuring appointment booking and management tools.",
    tech: ["Full-Stack", "Web", "Next.js", "AWS"],
    url: null,
    cover: "/img/project images/tinaaesthetics/Screenshot (9319).png",
    color: "#FFB800",
  },
  {
    id: 13,
    title: "istorya",
    tag: "Data, Machine Learning, and AI",
    description:
      "A local-first AI chatbot powered by open-source LLMs that runs entirely on-device for full privacy. Currently in development.",
    tech: ["Flutter", "LLMs"],
    url: null,
    cover: "/img/project images/istorya/85760453-3f0c-46bb-b51d-ea6c14a6aed8.jfif",
    color: "#FF3366",
  },
  {
    id: 14,
    title: "Week0 Weekly Schedule Designer",
    tag: "Personal Project",
    description:
      "Transforms calendar data into aesthetic, high-resolution wallpapers and exports layouts that reflow across devices.",
    tech: ["React", "Tailwind CSS", "HTML5 Canvas"],
    url: "https://week0-design.vercel.app",
    cover: "/img/project images/Week0/Screenshot 2025-12-08 220717.png",
    color: "#FF3366",
  },
  {
    id: 17,
    title: "Odoo Hotel Addon",
    tag: "Open Source",
    description:
      "Developed an Odoo module covering reservations, billing, inventory, and customer success workflows with custom dashboards.",
    tech: ["Python", "Odoo", "PostgreSQL"],
    url: "https://github.com/JanDexter/Odoo-hotel-addon",
    cover: null,
    color: "#C8FF00",
  },
  {
    id: 18,
    title: "Odoo AI Invoice Extractor",
    tag: "Automation",
    description:
      "Odoo ERP module that uses AI to automatically extract and populate invoice data from uploaded documents.",
    tech: ["Python", "Odoo", "PostgreSQL"],
    url: null,
    cover: null,
    color: "#00D4FF",
  },
  {
    id: 19,
    title: "Automatic Invoice Generator",
    tag: "Automation",
    description: "Automated invoice creation and email dispatch for tournaments using Google Workspace automations.",
    tech: ["Apps Script", "Gmail API", "Next.js"],
    url: null,
    cover: null,
    color: "#00D4FF",
  },
];

export function ProjectsSection() {
  const { ref, inView } = useInView(0.1);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.tag === activeFilter);

  return (
    <section id="projects" className="min-h-screen py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="mb-16"
        >
          <div
            className="inline-block bg-[#FF3366] text-white border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <span className="text-sm">05 // PROJECTS</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
            Data and Machine Learning
          </h2>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-8" style={{ fontFamily: "'Space Mono', monospace" }}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-2 text-xs border-3 border-primary transition-all cursor-pointer ${
                activeFilter === filter
                  ? "bg-secondary shadow-[3px_3px_0px_0px_#1a1a1a]"
                  : "bg-card hover:bg-muted"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="bg-card border-3 border-primary shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-[3px_3px_0px_0px_#1a1a1a] hover:translate-x-[3px] hover:translate-y-[3px] transition-all relative overflow-hidden group"
            >
              {/* Color accent bar */}
              <div className="h-2" style={{ backgroundColor: p.color }} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span
                      className="text-xs tracking-widest text-muted-foreground"
                      style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                      {p.tag}
                    </span>
                    <h3
                      className="mt-1"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1.5rem" }}
                    >
                      {p.title}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 border-2 border-primary hover:bg-secondary transition-colors"
                        aria-label={`Open ${p.title}`}
                      >
                        {p.url.includes("github.com") ? <Github size={16} /> : <ExternalLink size={16} />}
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4 h-40 border-2 border-primary bg-muted overflow-hidden">
                  {p.cover ? (
                    <button
                      type="button"
                      className="block h-full w-full cursor-zoom-in"
                      onClick={() => setSelectedProject(p)}
                      aria-label={`Preview ${p.title}`}
                    >
                      <img
                        src={p.cover}
                        alt={`${p.title} preview`}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </button>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <Code size={40} className="text-muted-foreground" />
                    </div>
                  )}
                </div>

                <p className="text-muted-foreground mb-4 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 border-2 border-primary bg-muted"
                      style={{ fontFamily: "'Space Mono', monospace" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover arrow */}
              <AnimatePresence>
                {hoveredId === p.id && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="absolute bottom-4 right-4"
                  >
                    <ChevronRight size={24} style={{ color: p.color }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(selectedProject)} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="w-[95vw] max-w-6xl sm:max-w-6xl border-3 border-primary bg-card p-4 shadow-[8px_8px_0px_0px_#1a1a1a]">
          {selectedProject ? (
            <div className="space-y-4">
              <DialogHeader className="text-left">
                <DialogTitle style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{selectedProject.title}</DialogTitle>
                <DialogDescription style={{ fontFamily: "'Space Mono', monospace" }}>
                  {selectedProject.tag}
                </DialogDescription>
              </DialogHeader>
              {selectedProject.cover ? (
                <div className="max-h-[85vh] overflow-auto border-2 border-primary bg-muted">
                  <div className="flex items-center justify-center p-2">
                    <img
                      src={selectedProject.cover}
                      alt={`${selectedProject.title} enlarged preview`}
                      className={
                        selectedProject.title === "DeMilked Website Redesign"
                          ? "h-auto w-full object-contain"
                          : "max-h-[80vh] w-auto max-w-full object-contain"
                      }
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

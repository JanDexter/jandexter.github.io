import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useInView } from "./useInView";
import { ExternalLink, Github, ChevronRight, Code } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { projects as sharedProjects } from "@/shared/data/projects";

const filters = ["All", "Client Work", "Open Source", "Automation", "UI/UX", "Data, Machine Learning, and AI", "Health Tech", "Personal Project"];

/** Accent colors mapped by tag for portfolio card styling */
const tagColors: Record<string, string> = {
  "Health Tech": "#00D4FF",
  "Data, Machine Learning, and AI": "#00D4FF",
  "Client Work": "#A855F7",
  "Personal Project": "#FF3366",
  "UI/UX": "#FFB800",
  "Open Source": "#C8FF00",
  "Automation": "#00D4FF",
};

const projects = sharedProjects.map((entry) => ({
  id: entry.id,
  title: entry.title,
  tag: entry.tag,
  description: entry.description,
  tech: entry.technologies,
  url: entry.links?.[0]?.url ?? null,
  cover: entry.images?.[0]?.src ?? null,
  color: tagColors[entry.tag] ?? "#00D4FF",
}));

export function ProjectsSection() {
  const { ref, inView } = useInView(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.tag === activeFilter);

  return (
    <section id="projects" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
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
            Selected Projects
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

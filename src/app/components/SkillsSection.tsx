import { motion } from "motion/react";
import { useInView } from "./useInView";

const skillCategories = [
  { title: "Programming Languages", items: ["Python", "C++", "Java", "JavaScript", "Kotlin"] },
  { title: "Web and Mobile Development", items: ["Flutter", "HTML", "CSS", "MySQL", "React Native"] },
  { title: "Design and UI/UX", items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Blender"] },
  { title: "Other Skills", items: ["Leadership", "Project Management", "Problem Solving", "Research", "Time Management"] },
];

const capabilityGroups = [
  "Data Analysis and Visualization (R, Excel, Power BI, Python)",
  "Programming (Java, Python, C++)",
  "DevOps and CI/CD (Docker, GitHub Actions, Git)",
  "Web Development (ReactJS, Tailwind CSS, VueJS, Laravel, Flask)",
  "Database Management (MySQL, PostgreSQL, MongoDB, Firebase, Supabase)",
  "Server Management (Linux Server, Google Cloud)",
  "Graphic Design (Figma, Branding, Adobe CC, Affinity, Canva)",
  "Project and Event Management",
  "Public Speaking and Representation",
  "Leadership and Team Collaboration",
  "Communication Skills",
  "Adaptability and Lifelong Learning",
];

export function SkillsSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="skills" className="min-h-screen py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-12">
          <div className="inline-block bg-[#C8FF00] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">06 // SKILLS</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Skills and Abilities</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 mb-6">
          {skillCategories.map((category, i) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="bg-card border-3 border-primary p-5 shadow-[5px_5px_0px_0px_#1a1a1a]"
            >
              <h3 className="mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{category.title}</h3>
              <div className="flex flex-wrap gap-2" style={{ fontFamily: "'Space Mono', monospace" }}>
                {category.items.map((item) => (
                  <span key={`${category.title}-${item}`} className="text-xs px-2 py-1 border-2 border-primary bg-muted">
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilityGroups.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 + i * 0.03 }}
              className="bg-card border-3 border-primary p-4 shadow-[4px_4px_0px_0px_#1a1a1a]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <p className="text-sm">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

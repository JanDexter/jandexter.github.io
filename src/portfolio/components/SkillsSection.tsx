import { motion } from "motion/react";
import { useInView } from "./useInView";
import { Logo } from "./Logo";

const S = "/logos/skills/";
const aws = "/logos/aws.svg";
const skillLogos: Record<string, string> = {
  "AWS CDK / CloudFormation": aws, Lambda: aws, Aurora: aws, "RDS Proxy": aws, SQS: aws,
  Terraform: S + "terraform.svg", GCP: S + "gcp.svg", Cloudflare: S + "cloudflare.svg", Docker: S + "docker.svg", "CI/CD": S + "githubactions.svg", k6: S + "k6.svg",
  TypeScript: S + "typescript.svg", "Node.js": S + "nodejs.svg", React: S + "react.svg", "Next.js": S + "nextjs.svg", Python: S + "python.svg", Rust: S + "rust.svg",
  PostgreSQL: S + "postgresql.svg", Supabase: S + "supabase.svg", MySQL: S + "mysql.svg", Redis: S + "redis.svg", MongoDB: S + "mongodb.svg",
  "Claude Code": S + "claude.svg", Kiro: "/logos/orgs/kiro.svg", Codex: S + "codex.svg", "MCP server development": S + "mcp.svg",
  Figma: S + "figma.svg", "Adobe Photoshop": "/img/photoshop.png", "Adobe Illustrator": "/img/illustrator.png", "Adobe After Effects": "/img/after-effects.png", Blender: "/img/blender-2.svg",
};

const skillCategories = [
  { title: "Cloud & DevOps", items: ["AWS CDK / CloudFormation", "Lambda", "Aurora", "RDS Proxy", "SQS", "Terraform", "GCP", "Cloudflare", "Docker", "CI/CD", "k6"] },
  { title: "Languages & Core", items: ["TypeScript", "Node.js", "React", "Next.js", "Python", "Rust"] },
  { title: "Databases", items: ["PostgreSQL", "Supabase", "MySQL", "Redis", "MongoDB"] },
  { title: "AI & Workflows", items: ["Claude Code", "Kiro", "Codex", "OpenCode", "Local LLMs", "MCP server development", "Spec-driven workflows"] },
  { title: "Design and UI/UX", items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Blender"] },
];

export function SkillsSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="skills" className="min-h-screen scroll-mt-6 py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} className="mb-12">
          <div className="inline-block bg-[#C8FF00] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="text-sm">06 // SKILLS</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>Skills and Abilities</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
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
                  <span key={`${category.title}-${item}`} className="text-xs px-2 py-1 border-2 border-primary bg-muted inline-flex items-center gap-1.5">
                    {skillLogos[item] && <Logo src={skillLogos[item]} size={14} />}
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

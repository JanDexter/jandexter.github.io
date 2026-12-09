import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, X } from "lucide-react";
import { navigateToAnchor } from "../utils/navigateToAnchor";

type NavItem = { id: string; label: string; href?: string };
const sections: NavItem[] = [
  { id: "hero", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "insights", label: "INSIGHTS" },
  { id: "articles", label: "ARTICLES" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
];

function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const getCurrentSection = () => {
      const focusLine = window.innerHeight * 0.45;
      let bestId = "hero";
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const section of sections) {
        if (section.href) continue;
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom >= focusLine) return section.id;
        const distance = Math.min(
          Math.abs(rect.top - focusLine),
          Math.abs(rect.bottom - focusLine)
        );
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = section.id;
        }
      }
      return bestId;
    };

    const update = () => {
      const id = getCurrentSection();
      setActive((prev) => (prev === id ? prev : id));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}

function scrollTo(id: string) {
  navigateToAnchor(id, { updateHistory: "push", smooth: true });
}

/** Desktop side nav — hidden below md */
export function SideNav() {
  const active = useActiveSection();

  return (
    <nav
      className="fixed left-3 top-1/2 -translate-y-1/2 z-[80] pointer-events-auto hidden lg:flex flex-col gap-4"
      aria-label="Section navigation"
      style={{ fontFamily: "'Space Mono', monospace" }}
    >
      {sections.map((s) => (
        <a
          key={s.id}
          href={s.href ?? `#${s.id}`}
          onClick={s.href ? undefined : (e) => { e.preventDefault(); scrollTo(s.id); }}
          className="group flex items-center gap-3 transition-transform duration-200 ease-out hover:translate-x-1 focus-visible:translate-x-1"
          aria-current={active === s.id ? "true" : undefined}
        >
          <motion.div
            className="w-3 h-3 border-2 border-primary"
            whileHover={{ backgroundColor: "#C8FF00", rotate: 45, scale: 1.3 }}
            animate={{
              backgroundColor: active === s.id ? "#C8FF00" : "rgba(200,255,0,0)",
              rotate: active === s.id ? 45 : 0,
              scale: active === s.id ? 1.3 : 1,
            }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <span
            className={`tracking-widest transition-all duration-200 group-hover:opacity-100 group-hover:underline group-hover:underline-offset-4 group-hover:decoration-secondary group-hover:decoration-2 ${
              active === s.id ? "text-sm opacity-100" : "text-[10px] opacity-85 dark:opacity-55"
            }`}
          >
            {s.label}
          </span>
        </a>
      ))}
    </nav>
  );
}

/** Mobile bottom-right nav — visible below md */
export function MobileNav() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const activeLabel = sections.find((s) => s.id === active)?.label ?? "HOME";
  const activeIndex = sections.findIndex((s) => s.id === active);

  return (
    <div
      className="fixed bottom-5 right-4 z-[80] lg:hidden flex flex-col items-end gap-2"
      style={{ fontFamily: "'Space Mono', monospace" }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="bg-card border-3 border-primary shadow-[6px_6px_0px_0px_var(--primary)] overflow-hidden"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={s.href ?? `#${s.id}`}
                onClick={s.href ? undefined : (e) => { e.preventDefault(); scrollTo(s.id); setOpen(false); }}
                className={`flex items-center gap-3 px-4 py-2.5 transition-colors ${
                  active === s.id ? "bg-secondary" : "hover:bg-muted"
                }`}
              >
                <div
                  className={`w-2 h-2 border-2 border-primary flex-shrink-0 ${active === s.id ? "bg-primary" : ""}`}
                />
                <span className="text-xs tracking-widest">{s.label}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 bg-primary text-primary-foreground border-3 border-primary px-3 py-2 shadow-[4px_4px_0px_0px_var(--secondary)] active:shadow-[2px_2px_0px_0px_var(--secondary)] active:translate-x-[2px] active:translate-y-[2px] transition-all"
        aria-label="Toggle navigation"
      >
        {/* Progress dots */}
        <div className="flex gap-1 items-center">
          {sections.map((_, i) => (
            <div
              key={i}
              className="transition-all"
              style={{
                width: i === activeIndex ? 10 : 4,
                height: 4,
                backgroundColor: i === activeIndex ? "var(--secondary)" : "var(--primary-foreground)",
                opacity: i === activeIndex ? 1 : 0.4,
              }}
            />
          ))}
        </div>
        <span className="text-[10px] tracking-widest">{activeLabel}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.15 }}>
          {open ? <X size={12} /> : <ChevronUp size={12} />}
        </motion.div>
      </button>
    </div>
  );
}

import { useEffect } from "react";
import { HeroSection } from "./components/HeroSection";
import { SideNav, MobileNav } from "./components/SideNav";
import { CustomCursor } from "./components/CustomCursor";
import { AboutSection } from "./components/AboutSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { InsightsSection } from "./components/InsightsSection";
import { ArticlesSection } from "./components/ArticlesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationSection } from "./components/EducationSection";
import { ContactSection } from "./components/ContactSection";
import { LogoBadge } from "@/shared/components/LogoBadge";
import { ThemeToggle } from "@/shared/components/ThemeToggle";
import { navigateToAnchor } from "./utils/navigateToAnchor";

export default function App() {
  useEffect(() => {
    const syncFromHash = (smooth: boolean) => {
      if (window.location.hash) {
        navigateToAnchor(window.location.hash, {
          updateHistory: "replace",
          smooth,
        });
      }
    };

    const rafId = requestAnimationFrame(() => syncFromHash(false));
    const onHashChange = () => syncFromHash(true);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <div className="relative scroll-smooth overflow-x-hidden">
      <CustomCursor />
      <div className="site-grid-bg" aria-hidden="true"></div>
      <LogoBadge />
      <ThemeToggle />
      <SideNav />
      <MobileNav />
      <main className="relative z-10 lg:px-36">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <InsightsSection />
        <ArticlesSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}

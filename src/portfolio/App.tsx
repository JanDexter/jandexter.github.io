import { Suspense, lazy } from "react";
import { HeroSection } from "./components/HeroSection";
import { SideNav, MobileNav } from "./components/SideNav";
import { CustomCursor } from "./components/CustomCursor";
import { LogoBadge } from "@/shared/components/LogoBadge";
import { ThemeToggle } from "@/shared/components/ThemeToggle";

const AboutSection = lazy(() => import("./components/AboutSection").then((m) => ({ default: m.AboutSection })));
const ExperienceSection = lazy(() => import("./components/ExperienceSection").then((m) => ({ default: m.ExperienceSection })));
const InsightsSection = lazy(() => import("./components/InsightsSection").then((m) => ({ default: m.InsightsSection })));
const ArticlesSection = lazy(() => import("./components/ArticlesSection").then((m) => ({ default: m.ArticlesSection })));
const ProjectsSection = lazy(() => import("./components/ProjectsSection").then((m) => ({ default: m.ProjectsSection })));
const SkillsSection = lazy(() => import("./components/SkillsSection").then((m) => ({ default: m.SkillsSection })));
const EducationSection = lazy(() => import("./components/EducationSection").then((m) => ({ default: m.EducationSection })));
const ContactSection = lazy(() => import("./components/ContactSection").then((m) => ({ default: m.ContactSection })));

export default function App() {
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
        <Suspense fallback={null}>
          <AboutSection />
          <ExperienceSection />
          <InsightsSection />
          <ArticlesSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
}

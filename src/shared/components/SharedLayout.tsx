import { type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { SkipLink } from "./SkipLink";
import { SiteNav } from "./SiteNav";
import { Footer } from "./Footer";
import { LogoBadge } from "./LogoBadge";
import { ThemeToggle } from "./ThemeToggle";

interface SharedLayoutProps {
  children: ReactNode;
  siteName?: string;
  currentPath?: string;
}

/**
 * SharedLayout — wraps page content with:
 * - Theme provider (next-themes)
 * - Skip link (first in tab order)
 * - Banner landmark with site navigation
 * - Main landmark (contentful region)
 * - Contentinfo landmark (footer)
 */
export function SharedLayout({ children, siteName, currentPath }: SharedLayoutProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <SkipLink targetId="main-content" />
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <header role="banner" className="w-full border-b-3 border-primary bg-background py-3 px-4 sm:px-8">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
            <SiteNav currentPath={currentPath} />
          </div>
        </header>

        <LogoBadge />
        <ThemeToggle />

        <main id="main-content" role="main" className="flex-1">
          {children}
        </main>

        <Footer currentSite={siteName} />
      </div>
    </ThemeProvider>
  );
}

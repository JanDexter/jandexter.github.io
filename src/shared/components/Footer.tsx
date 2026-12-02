interface FooterProps {
  currentSite?: string;
}

const siteLinks = [
  { label: "Home", href: "https://jandexter.me" },
  { label: "Read", href: "https://read.jandexter.me" },
  { label: "Projects", href: "https://projects.jandexter.me" },
];

/** Cross-site footer with navigation links and copyright. */
export function Footer({ currentSite }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="w-full border-t-3 border-primary bg-background py-8 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-4 flex-wrap">
            {siteLinks.map((link) => {
              const isCurrent = currentSite ? link.href.includes(currentSite) : false;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`text-sm font-bold transition-colors hover:text-secondary ${
                      isCurrent ? "text-secondary" : "text-foreground"
                    }`}
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <p
          className="text-sm text-muted-foreground"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          © {year} Jan Dexter
        </p>
      </div>
    </footer>
  );
}

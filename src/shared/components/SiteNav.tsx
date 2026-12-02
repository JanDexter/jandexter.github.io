interface NavLink {
  label: string;
  href: string;
}

const defaultLinks: NavLink[] = [
  { label: "Home", href: "https://jandexter.me" },
  { label: "Read", href: "https://read.jandexter.me" },
  { label: "Projects", href: "https://projects.jandexter.me" },
];

interface SiteNavProps {
  links?: NavLink[];
  currentPath?: string;
}

/** Responsive navigation links between sites — visible at 320–1920px viewports. */
export function SiteNav({ links = defaultLinks, currentPath }: SiteNavProps) {
  return (
    <nav aria-label="Site navigation" className="w-full">
      <ul className="flex items-center gap-1 sm:gap-3 flex-wrap">
        {links.map((link) => {
          const isCurrent = currentPath ? link.href.includes(currentPath) : false;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`
                  inline-flex items-center px-3 py-2 min-h-[44px] text-sm font-bold border-2 border-primary transition-all
                  ${isCurrent
                    ? "bg-primary text-primary-foreground shadow-[3px_3px_0px_0px_#C8FF00]"
                    : "bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:shadow-[3px_3px_0px_0px_#C8FF00] hover:translate-x-[-1px] hover:translate-y-[-1px]"
                  }
                `}
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

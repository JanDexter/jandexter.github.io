interface SkipLinkProps {
  targetId?: string;
}

/** Skip-to-main-content link — first in tab order, visible on :focus. */
export function SkipLink({ targetId = "main-content" }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:border-3 focus:border-primary focus:shadow-[4px_4px_0px_0px_#C8FF00] focus:font-bold focus:no-underline"
      onFocus={(e) => {
        // Ensure visibility by removing sr-only positioning
        e.currentTarget.style.clip = "auto";
        e.currentTarget.style.clipPath = "none";
      }}
    >
      Skip to main content
    </a>
  );
}

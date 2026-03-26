/** Fixed top-left logo mark — visible on all screen sizes. */
export function LogoBadge() {
  return (
    <a
      href="#hero"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="fixed top-4 left-4 z-[80] group hidden lg:block"
      aria-label="Go to top"
    >
      <div
        className="w-11 h-11 bg-primary border-3 border-primary shadow-[4px_4px_0px_0px_#C8FF00] group-hover:shadow-[2px_2px_0px_0px_#C8FF00] group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all flex flex-col overflow-hidden"
        aria-hidden="true"
      >
        {/* Neon green top stripe */}
        <div className="h-[5px] bg-secondary w-full flex-shrink-0" />
        {/* JD text */}
        <div className="flex-1 flex items-center justify-center">
          <span
            className="text-primary-foreground font-bold leading-none select-none"
            style={{ fontFamily: "'Space Mono', monospace", fontSize: "13px", letterSpacing: "0.02em" }}
          >
            JD
          </span>
        </div>
      </div>
    </a>
  );
}

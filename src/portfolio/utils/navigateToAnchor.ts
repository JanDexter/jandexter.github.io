import { resolveAnchorId } from "../data/anchors";

export interface NavigateToAnchorOptions {
  updateHistory?: "push" | "replace" | "none";
  smooth?: boolean;
}

/**
 * Scrolls to a section or subsection by id or alias (e.g. "#article" -> "#articles")
 * and updates the browser URL hash when requested.
 */
export function navigateToAnchor(
  rawHash: string,
  options: NavigateToAnchorOptions = {}
): boolean {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return false;
  }

  const { updateHistory = "push", smooth = true } = options;
  const resolved = resolveAnchorId(rawHash);
  if (!resolved) return false;

  const targetEl =
    document.getElementById(resolved) ??
    document.getElementById(rawHash.replace(/^#+/, "").trim());
  if (!targetEl) return false;

  const finalId = targetEl.id || resolved;
  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  targetEl.scrollIntoView({
    behavior: smooth && !prefersReducedMotion ? "smooth" : "auto",
    block: "start",
  });

  const targetHash = `#${finalId}`;
  if (updateHistory !== "none" && window.location.hash !== targetHash) {
    const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`;
    if (updateHistory === "push") {
      window.history.pushState(null, "", nextUrl);
    } else {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  return true;
}

import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "next-themes";

const TRAIL_LENGTH = 12;
const COLORS = ["#C8FF00", "#00D4FF"];

// Arrow cursor — tip at (0,0), 14×18 px bounding box
const ARROW_CLIP =
  "polygon(0px 0px, 0px 14px, 4px 10px, 6px 18px, 9px 16px, 7px 9px, 14px 9px)";

// Offset from cursor tip to the tail (butt end of the shaft) — approx centre of the back edge
const TAIL_X = 9;
const TAIL_Y = 11;

export function CustomCursor() {
  const [supported, setSupported] = useState(false);
  const [visible, setVisible] = useState(false);
  const { resolvedTheme } = useTheme();

  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouse = useRef({ x: -100, y: -100 });
  const trail = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 }))
  );
  const raf = useRef(0);
  const styleRef = useRef<HTMLStyleElement | null>(null);

  // Determine cursor color based on theme (white in dark mode)
  const isDarkMode = resolvedTheme === "dark";
  const cursorColor = isDarkMode ? "#FFFFFF" : "#1a1a1a";

  const setTrailRef = useCallback(
    (i: number) => (el: HTMLDivElement | null) => {
      trailRefs.current[i] = el;
    },
    []
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setSupported(true);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const style = document.createElement("style");
    style.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(style);
    styleRef.current = style;

    const animate = () => {
      const { x: mx, y: my } = mouse.current;
      // Trail origin = tail of the cursor arrow
      const tx = mx + TAIL_X;
      const ty = my + TAIL_Y;

      // Each trail dot follows the one ahead, anchored to the tail
      trail.current[0].x += (tx - trail.current[0].x) * 0.45;
      trail.current[0].y += (ty - trail.current[0].y) * 0.45;
      for (let i = 1; i < TRAIL_LENGTH; i++) {
        trail.current[i].x += (trail.current[i - 1].x - trail.current[i].x) * 0.3;
        trail.current[i].y += (trail.current[i - 1].y - trail.current[i].y) * 0.3;
      }

      // Cursor tip at exact mouse position
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }

      // Trail dots — grow smaller and fade further from tail
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const el = trailRefs.current[i];
        if (!el) continue;
        const { x, y } = trail.current[i];
        const progress = (i + 1) / TRAIL_LENGTH;
        const size = 7 * (1 - progress * 0.65);
        const opacity = (1 - progress) * 0.55;
        el.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.opacity = String(opacity);
      }

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf.current);
      if (styleRef.current) {
        styleRef.current.remove();
        styleRef.current = null;
      }
    };
  }, []);

  if (!supported) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Trail — alternating brand colours, shrinking away from the tail */}
      {trail.current.map((_, i) => (
        <div
          key={i}
          ref={setTrailRef(i)}
          className="fixed top-0 left-0 will-change-transform"
          style={{ width: 7, height: 7, backgroundColor: COLORS[i % 2] }}
        />
      ))}

      {/* Arrow cursor — white in dark mode, dark in light mode */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{
          width: 14,
          height: 18,
          backgroundColor: cursorColor,
          clipPath: ARROW_CLIP,
        }}
      />
    </div>
  );
}

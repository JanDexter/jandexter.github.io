import { motion } from "motion/react";
import { useInView } from "./useInView";
import { articles } from "../data/articles";
import { useEffect, useState } from "react";

const focusAreas = [
  "Cloud architecture on AWS (CDK, serverless)",
  "Backend systems built for high concurrency",
  "Developer community leadership",
  "Speaking and technical writing",
];

const aboutSlides = [
  { image: "/img/slideshow/_1.png", imageAlt: "Slide 1" },
  { image: "/img/slideshow/IMG_1943.jpg", imageAlt: "Slide 2" },
  { image: "/img/slideshow/IMG_9018.JPG", imageAlt: "Slide 3" },
  { image: "/img/slideshow/IMG_1929.jpg", imageAlt: "Slide 4" },
  { image: "/img/slideshow/_DSC6081.JPG", imageAlt: "Slide 5" },
  { image: "/img/slideshow/_DSC6623.JPG", imageAlt: "Slide 6" },
  { image: "/img/slideshow/_MG_2560.jpg", imageAlt: "Slide 7" },
];

const techStack = [
  "AWS", "AWS CDK", "Lambda", "Aurora Serverless", "SQS", "Terraform", "GCP", "Cloudflare", "Docker",
  "TypeScript", "Node.js", "React", "Next.js", "Python", "Rust", "PostgreSQL", "Redis", "Kiro",
];

// Shared card height so stat cards and focus-area cards are visually balanced
const CARD_H = "min-h-[7.5rem]";

export function AboutSection() {
  const { ref, inView } = useInView(0.2);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % aboutSlides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="min-h-screen scroll-mt-6 py-16 md:py-28 px-4 md:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-10 md:mb-16"
        >
          <div
            className="inline-block bg-[#00D4FF] text-[#1a1a1a] border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <span className="text-sm">02 // ABOUT</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
            Building scalable systems and communities.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 mb-16">
          {/* Left column: bio + stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16, duration: 0.55 }}
            className="flex flex-col gap-5"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <p className="text-[1.1rem] leading-relaxed text-muted-foreground">
              I'm JD, a <strong className="font-semibold text-foreground">cloud and backend engineer</strong>,{" "}
              <strong className="font-semibold text-foreground">developer community leader</strong>, and{" "}
              <strong className="font-semibold text-foreground">illustrator</strong>. I design AWS
              architectures for production workloads and ship
              them for clients across time zones.
            </p>
            <p className="text-[1.1rem] leading-relaxed text-muted-foreground">
              Day to day that means <strong className="font-semibold text-foreground">full-stack product work</strong>,{" "}
              <strong className="font-semibold text-foreground">infrastructure and DevOps</strong>, and{" "}
              <strong className="font-semibold text-foreground">community leadership</strong>: I lead the
              AWS Student Builder Group at Ateneo de Davao and speak at AWS Community Day, PyCon Davao,
              and WebDavao.
            </p>
            <p className="text-[1.1rem] leading-relaxed text-muted-foreground">
              When I'm not coding or designing, I'm usually
              somewhere between a <strong className="font-semibold text-foreground">whiteboard session</strong>,
              a stage, or a sketchbook.
            </p>
            <p className="text-[1.1rem] leading-relaxed text-muted-foreground">
              I play some video games too, but only if I can do it with friends. 
              If you want to chat about anything from tech to art to game recommendations, feel free to reach out!
            </p>

            {/* Stat cards — same min-height as focus-area cards opposite */}
            <div className="grid grid-cols-3 gap-3 mt-auto pt-2">
              {[
                { num: "17+", label: "Production Apps" },
                { num: "10", label: "Talks Given" },
                { num: String(articles.length), label: "Articles Published" },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`${CARD_H} bg-card border-3 border-primary p-4 shadow-[4px_4px_0px_0px_#C8FF00] flex flex-col justify-between`}
                >
                  <div className="text-2xl md:text-[1.7rem] font-bold" style={{ fontFamily: "'Space Mono', monospace" }}>
                    {s.num}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: slideshow + focus-area cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="flex flex-col gap-4"
          >
            {/* Slideshow */}
            <div className="relative bg-card border-3 border-primary shadow-[6px_6px_0px_0px_#1a1a1a] overflow-hidden flex-shrink-0">
              <div className="relative h-72 md:h-80">
                {aboutSlides.map((slide, index) => (
                  <img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.imageAlt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${index === activeSlide ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {aboutSlides.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 border-2 border-primary transition-all ${index === activeSlide ? "w-7 bg-secondary" : "w-3 bg-card"}`}
                  />
                ))}
              </div>
            </div>

            {/* Focus-area cards — 2×2, same min-height as stat cards opposite */}
            <div className="grid grid-cols-2 gap-3">
              {focusAreas.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className={`${CARD_H} bg-card border-3 border-primary p-4 shadow-[4px_4px_0px_0px_#1a1a1a] flex items-start`}
                >
                  <p className="text-xs md:text-[13px] leading-snug" style={{ fontFamily: "'Space Mono', monospace" }}>{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scrolling tech ticker */}
        <div className="overflow-hidden border-y-3 border-primary py-4">
          <motion.div
            className="flex gap-6 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            {[...techStack, ...techStack].map((t, i) => (
              <span key={i} className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-secondary inline-block" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

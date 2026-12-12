import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Facebook, Mail, ArrowDown } from "lucide-react";
import { articles } from "../data/articles";
import { BUILDER_CENTER_PROFILE_URL } from "../data/builder-center-promo";
import { AwsLogo } from "./AwsLogo";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const roles = [
  "Cloud and Backend Engineer",
  "Full Stack Product Engineer",
  "AWS Student Builder Group Leader",
  "Digital Artist",
];

const stats = [
  { value: "17+", label: "Production apps" },
  { value: "10", label: "Talks given" },
  { value: String(articles.length), label: "Articles published" },
];

const CHECKER_BG = {
  backgroundImage:
    "linear-gradient(45deg,#ece7de 25%,transparent 25%),linear-gradient(-45deg,#ece7de 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ece7de 75%),linear-gradient(-45deg,transparent 75%,#ece7de 75%),radial-gradient(circle at 20% 20%,rgba(0,212,255,.35),transparent 45%),radial-gradient(circle at 80% 80%,rgba(200,255,0,.35),transparent 40%)",
  backgroundSize: "24px 24px,24px 24px,24px 24px,24px 24px,auto,auto",
  backgroundPosition: "0 0,0 12px,12px -12px,-12px 0,0 0,0 0",
};

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 3000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 25);
    } else {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="min-h-screen scroll-mt-6 flex items-center justify-center px-4 py-14 md:px-6 md:py-28 relative overflow-hidden"
    >
      <div className="max-w-6xl w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 lg:items-center">

          {/* ── Left / main column ── */}
          <div>
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-3 md:mb-5"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              <div className="inline-block bg-secondary border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff]">
                <span className="text-xs sm:text-sm font-bold tracking-wider">$ who_is_jd</span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mb-2 font-bold"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.2rem, 9vw, 5rem)",
                lineHeight: 1.05,
              }}
            >
              Jan Dexter{" "}
              <span className="relative inline-block">
                Diaz
                <span className="absolute left-0 -bottom-1 w-full h-2.5 bg-secondary -z-10 -skew-x-3" />
              </span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mb-4 md:mb-6 min-h-[2rem] flex items-center"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              <span className="text-base sm:text-xl md:text-2xl text-foreground/85">
                {">"} {displayed}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="inline-block w-2.5 h-5 bg-accent ml-1 align-middle"
                />
              </span>
            </motion.div>

            {/* ── Mobile-only image ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="lg:hidden mb-5"
            >
              <div className="bg-card border-3 border-primary p-2.5 shadow-[6px_6px_0px_0px_#1a1a1a]">
                <div className="relative border-3 border-primary" style={CHECKER_BG}>
                  <img
                    src="/img/hero.png"
                    alt="Jan Dexter N. Diaz"
                    className="w-full h-[15rem] sm:h-[20rem] object-contain"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width={1080}
                    height={1280}
                  />
                </div>
              </div>
              {/* Current Focus — inline on mobile */}
              <div className="mt-2 bg-primary text-primary-foreground border-3 border-primary px-4 py-2.5 shadow-[4px_4px_0px_0px_#C8FF00]">
                <p className="text-[10px] font-bold tracking-[0.18em] uppercase" style={{ fontFamily: "'Space Mono', monospace" }}>
                  Current Focus
                </p>
                <p className="text-sm mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Cloud Engineering and Embedded Systems
                </p>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mb-5 md:mb-7 text-sm md:text-lg leading-relaxed text-foreground/65 border-l-4 border-secondary pl-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              AWS Certified cloud and backend engineer who designs and ships cloud architectures for production
              workloads and explains them to clients and developer communities. Also delivers talks and workshops at large events. Based in Davao City,
              Philippines.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72 }}
              className="grid grid-cols-3 gap-2 mb-5 md:mb-7"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-card border-3 border-primary p-3 md:p-5 shadow-[4px_4px_0px_0px_#1a1a1a] flex flex-col justify-between border-t-[5px] border-t-secondary min-h-[5.5rem] md:min-h-[7rem]"
                >
                  <p className="text-xl md:text-3xl font-bold">{s.value}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground leading-tight mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.84 }}
              className="flex flex-wrap gap-2 mb-5 md:mb-7"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              {[
                { icon: Mail, label: "Email", href: "mailto:diazjandexter@gmail.com" },
                { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/jan.dexter.23/" },
                { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/jandexterdiaz", navigate: true },
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jan-dexter/" },
                { icon: Github, label: "GitHub", href: "https://github.com/JanDexter" },
                { icon: AwsLogo, label: "AWS Builder Center", href: BUILDER_CENTER_PROFILE_URL },
              ].map(({ icon: Icon, label, href, navigate }) => (
                <a
                  key={label}
                  href={navigate ? undefined : href}
                  onClick={navigate ? (e: React.MouseEvent) => { e.preventDefault(); window.open(href, "_blank", "noreferrer"); } : undefined}
                  target={!navigate && href.startsWith("http") ? "_blank" : undefined}
                  rel={!navigate && href.startsWith("http") ? "noreferrer" : undefined}
                  className="w-10 h-10 flex items-center justify-center bg-card border-3 border-primary shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-secondary transition-all flex-shrink-0 cursor-pointer"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Desktop-only image column ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="relative hidden lg:block"
          >
            <div className="bg-card border-3 border-primary p-4 shadow-[8px_8px_0px_0px_#1a1a1a]">
              <div className="relative border-3 border-primary" style={CHECKER_BG}>
                <img
                  src="/img/hero.png"
                  alt="Jan Dexter N. Diaz"
                  className="w-full h-[34rem] object-contain"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={1080}
                  height={1280}
                />
              </div>
            </div>
            <div className="absolute -bottom-5 left-6 bg-primary text-primary-foreground border-3 border-primary px-5 py-3.5 shadow-[6px_6px_0px_0px_#C8FF00]">
              <p className="text-xs font-bold tracking-[0.18em] uppercase" style={{ fontFamily: "'Space Mono', monospace" }}>
                Current Focus
              </p>
              <p className="text-base mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Cloud Engineering and Embedded Systems
              </p>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center mt-4"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <span
            className="text-xs text-muted-foreground mb-2 tracking-widest"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            SCROLL
          </span>
          <ArrowDown size={18} className="text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
}

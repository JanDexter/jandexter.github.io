import { motion } from "motion/react";
import { useInView } from "./useInView";
import { Mail, Send, MapPin, Calendar, Github, Linkedin, Facebook } from "lucide-react";
import { FooterAnimation } from "./FooterAnimation";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function ContactSection() {
  const { ref, inView } = useInView(0.2);

  return (
    <section id="contact" className="min-h-screen py-20 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          className="mb-10"
        >
          <div
            className="inline-block bg-[#A855F7] text-white border-3 border-primary px-4 py-2 shadow-[4px_4px_0px_0px_#1a1a1a] dark:shadow-[4px_4px_0px_0px_#ffffff] mb-4"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <span className="text-sm">08 // CONTACT</span>
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
            Let's Connect
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-lg text-muted-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Whether you want to collaborate on a project, invite me to speak at your event,
              or build a product from scratch, I'd love to hear from you.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, text: "diazjandexter@gmail.com" },
                { icon: MapPin, text: "Davao City, Philippines" },
                { icon: Calendar, text: "Open to speaking engagements" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  <div className="w-10 h-10 bg-secondary border-3 border-primary flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto">
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2" style={{ fontFamily: "'Space Mono', monospace" }}>Socials</p>
            <div className="flex gap-2" style={{ fontFamily: "'Space Mono', monospace" }}>
              {[
                { icon: Mail, label: "Email", href: "mailto:diazjandexter@gmail.com" },
                { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/jan.dexter.23/" },
                { icon: InstagramIcon, label: "IG", href: "https://instagram.com/jandexterdiaz", navigate: true },
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jan-dexter/" },
                { icon: Github, label: "GitHub", href: "https://github.com/JanDexter" },
              ].map(({ icon: Icon, label, href, navigate }) => (
                <a
                  key={label}
                  href={navigate ? undefined : href}
                  onClick={navigate ? (e: React.MouseEvent) => { e.preventDefault(); window.open(href, "_blank", "noreferrer"); } : undefined}
                  target={!navigate && href.startsWith("http") ? "_blank" : undefined}
                  rel={!navigate && href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center bg-card border-3 border-primary shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-secondary transition-all flex-shrink-0 cursor-pointer"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <div>
              <label htmlFor="name" className="text-sm mb-1 block">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none"
                placeholder="Your name"
                defaultValue=""
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm mb-1 block">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none"
                placeholder="you@example.com"
                defaultValue=""
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm mb-1 block">
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none resize-none"
                placeholder="Tell me what you are building and how I can help."
              />
            </div>
            <motion.button
              type="submit"
              className="w-full bg-primary text-primary-foreground border-3 border-primary px-6 py-2 shadow-[4px_4px_0px_0px_#C8FF00] hover:shadow-[2px_2px_0px_0px_#C8FF00] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer"
              whileTap={{ scale: 0.98 }}
            >
              <Send size={18} />
              Send Message
            </motion.button>
          </motion.form>
        </div>

      </div>

      {/* Full-width animation — breaks out to viewport edges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="relative mt-4 opacity-70"
        style={{ left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw", width: "100vw" }}
      >
        <FooterAnimation />
      </motion.div>
      <p
        className="text-center text-xs text-muted-foreground mt-1"
        style={{ fontFamily: "'Space Mono', monospace" }}
      >
        Let's waste time chasing cars.
      </p>

      {/* Copyright */}
      <footer className="mt-2 pb-2 text-center" style={{ fontFamily: "'Space Mono', monospace" }}>
        <p className="text-xs text-muted-foreground">
          &copy; 2026 Jan Dexter Diaz.
        </p>
      </footer>
    </section>
  );
}

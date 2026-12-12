import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useInView } from "./useInView";
import { Mail, Send, MapPin, Calendar, Github, Linkedin, Facebook, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { FooterAnimation } from "./FooterAnimation";
import { BUILDER_CENTER_PROFILE_URL } from "../data/builder-center-promo";
import { AwsLogo } from "./AwsLogo";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type FormState = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const { ref, inView } = useInView(0.2);
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setErrorMsg("Please fill in all fields.");
      setFormState("error");
      return;
    }
    setFormState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, name: fields.name, email: fields.email, message: fields.message }),
      });
      const data = await res.json();
      if (data.success) {
        setFormState("success");
        setFields({ name: "", email: "", message: "" });
      } else {
        setErrorMsg(data?.message ?? "Something went wrong. Please try again.");
        setFormState("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setFormState("error");
    }
  }

  return (
    <section id="contact" className="min-h-screen scroll-mt-6 py-20 px-6" ref={ref}>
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
            <div className="flex flex-wrap gap-2" style={{ fontFamily: "'Space Mono', monospace" }}>
              {[
                { icon: Mail, label: "Email", href: "mailto:diazjandexter@gmail.com" },
                { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/jan.dexter.23/" },
                { icon: InstagramIcon, label: "IG", href: "https://instagram.com/jandexterdiaz", navigate: true },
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
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center bg-card border-3 border-primary shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[2px_2px_0px_0px_#1a1a1a] hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-secondary transition-all flex-shrink-0 cursor-pointer"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center gap-4 border-3 border-primary bg-card p-10 shadow-[4px_4px_0px_0px_#C8FF00] text-center"
                >
                  <CheckCircle size={40} className="text-[#C8FF00] stroke-[2.5]" />
                  <p className="text-base font-semibold">Message sent!</p>
                  <p className="text-sm text-muted-foreground">I'll get back to you as soon as I can.</p>
                  <button
                    onClick={() => setFormState("idle")}
                    className="mt-2 text-xs underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div>
                    <label htmlFor="name" className="text-sm mb-1 block">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={fields.name}
                      onChange={handleChange}
                      className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none"
                      placeholder="Your name"
                      disabled={formState === "loading"}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm mb-1 block">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={fields.email}
                      onChange={handleChange}
                      className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none"
                      placeholder="you@example.com"
                      disabled={formState === "loading"}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm mb-1 block">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={fields.message}
                      onChange={handleChange}
                      className="w-full border-3 border-primary bg-card px-4 py-2 shadow-[3px_3px_0px_0px_#1a1a1a] focus:shadow-[1px_1px_0px_0px_#1a1a1a] focus:translate-x-[2px] focus:translate-y-[2px] transition-all outline-none resize-none"
                      placeholder="Tell me what you are building and how I can help."
                      disabled={formState === "loading"}
                    />
                  </div>

                  <AnimatePresence>
                    {formState === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex items-center gap-2 border-3 border-red-500 bg-red-50 dark:bg-red-950/30 px-3 py-2 text-red-600 dark:text-red-400 text-xs"
                      >
                        <AlertCircle size={14} className="flex-shrink-0" />
                        {errorMsg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full bg-primary text-primary-foreground border-3 border-primary px-6 py-2 shadow-[4px_4px_0px_0px_#C8FF00] hover:shadow-[2px_2px_0px_0px_#C8FF00] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
                    whileTap={{ scale: 0.98 }}
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader size={18} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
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

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { CheckCircle2, Copy } from "lucide-react";
import { SketchLayer } from "../SketchLayer";
import { SKETCHES_BACK, SKETCHES_FRONT } from "../sketchData";
import { useStoryScrollContainer } from "../scroll/StoryScrollContext";

const CONNECT_LINKS = [
  {
    label: "Email",
    value: "suryapr.exe14@gmail.com",
    href: "mailto:suryapr.exe14@gmail.com",
    target: "",
  },
  {
    label: "GitHub",
    value: "github.com/Surya-ux-max",
    href: "https://github.com/Surya-ux-max",
    target: "_blank",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/suryaprakash-s",
    href: "https://www.linkedin.com/in/suryaprakash-s-20269631a/",
    target: "_blank",
  },
];

const MARQUEE_ITEMS = [
  "AI Engineer",
  "RAG Specialist",
  "Web Developer",
  "Full-Stack",
  "LLM Ops",
  "Open to Work",
  "Coimbatore",
  "Sri Eshwar",
];

/**
 * ConnectSection
 * Transition Mechanism: Classic Cinema Circular Iris Aperture Finale.
 * Opens from a pinpoint yellow-ringed spotlight at dead center
 * (circle(4%) → circle(150%)) directly over the yellow background of Hobbies,
 * resolving to a serene, locked monumental finale.
 */
export default function ConnectSection() {
  const sectionRef = useRef(null);
  const containerRef = useStoryScrollContainer();
  const prefersReducedMotion = useReducedMotion();
  const [copiedToast, setCopiedToast] = useState(false);

  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    mass: 0.25,
  });

  // Circular iris expanding seamlessly to clear all ultra-wide corners by snap (0.48)
  const irisRadius = useTransform(progress, [0.06, 0.48], [4, 150]);
  const irisClip = useTransform(irisRadius, (r) => `circle(${r}% at 50% 50%)`);

  // Luminous yellow aperture ring tracking the opening edge, dissolving once open
  const ringScale = useTransform(progress, [0.06, 0.46], [0.1, 2.3]);
  const ringOpacity = useTransform(progress, [0.06, 0.16, 0.4, 0.48], [0, 0.9, 0.4, 0]);

  // Crisp opacity wash — zero repetitive sliding
  const contentOpacity = useTransform(progress, [0.16, 0.46], [0, 1]);

  const handleCopyEmail = (email) => {
    if (email && email.includes("@")) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard
          .writeText(email)
          .then(() => {
            setCopiedToast(true);
            setTimeout(() => setCopiedToast(false), 2200);
          })
          .catch(() => {});
      }
    }
  };

  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="connect"
        aria-label="Connect"
        className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex flex-col overflow-hidden bg-black text-yellow-400"
      >
        <ConnectContent copiedToast={copiedToast} handleCopyEmail={handleCopyEmail} />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="connect"
      aria-label="Connect"
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden bg-yellow-400 text-yellow-400"
    >
      {/* Expanding Spotlight Iris Layer */}
      <motion.div
        style={{ clipPath: irisClip }}
        className="relative w-full h-full flex flex-col overflow-hidden bg-black will-change-[clip-path]"
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative w-full h-full flex flex-col"
        >
          <ConnectContent copiedToast={copiedToast} handleCopyEmail={handleCopyEmail} />
        </motion.div>
      </motion.div>

      {/* Pulsing Yellow Aperture Ring following the Iris Edge */}
      <motion.div
        aria-hidden="true"
        style={{ scale: ringScale, opacity: ringOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vmin] h-[75vmin] rounded-full border-[4px] border-yellow-400 pointer-events-none z-20 will-change-transform"
      />
    </section>
  );
}

function ConnectContent({ copiedToast, handleCopyEmail }) {
  return (
    <>
      <SketchLayer paths={SKETCHES_BACK} strokeColor="#facc15" opacityMultiplier={0.4} />
      <SketchLayer paths={SKETCHES_FRONT} strokeColor="#facc15" opacityMultiplier={0.4} className="z-[15]" />

      <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden z-0">
        <span className="text-[min(55vh,35vw)] font-black tracking-[-0.1em] text-yellow-400/[0.03] select-none leading-none pr-[2vw]">
          CONNECT
        </span>
      </div>

      <div className="flex-1 flex items-center px-[6vw] gap-[6vw] z-10 min-h-0">
        <div className="flex flex-col gap-[4vh] flex-shrink-0 max-w-[46vw]">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-10 bg-yellow-400" />
            <span className="font-mono text-[min(1.6vh,1vw)] uppercase tracking-[0.25em] text-yellow-400/60">
              Get In Touch
            </span>
          </div>

          <div className="flex items-end leading-[0.8]">
            <h1 className="text-[min(24vh,12vw)] font-black tracking-[-0.08em] text-yellow-400">
              C
            </h1>
            <span className="text-[min(7.5vh,4.2vw)] font-bold ml-[1vw] mb-[2vh] text-yellow-400">
              onnect
            </span>
          </div>

          <h2 className="text-[min(5vh,3vw)] font-black leading-tight tracking-tighter uppercase max-w-lg text-yellow-400">
            Let&apos;s build
            <br />
            <span className="text-yellow-400/40">something remarkable.</span>
          </h2>

          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-yellow-400 rounded-full self-start text-black font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_rgba(250,204,21,0.2)] select-none">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>
            <span>Open to Opportunities</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-2">
          {CONNECT_LINKS.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              target={link.target || undefined}
              rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
              onClick={() => {
                if (link.label === "Email") {
                  handleCopyEmail(link.value);
                }
              }}
              className="group relative flex items-center justify-between py-6 border-b-4 border-yellow-400/20 hover:border-yellow-400 overflow-hidden cursor-pointer select-none text-yellow-400 transition-colors"
            >
              <div className="absolute inset-0 bg-yellow-400 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />

              <div className="relative z-10 flex items-baseline gap-6">
                <span className="font-mono text-xs text-yellow-400/50 group-hover:text-black/60 transition-colors uppercase">
                  0{idx + 1} // {link.label}
                </span>
                <span className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-yellow-400 group-hover:text-black transition-colors flex items-center gap-3">
                  {link.value}
                  {link.label === "Email" && (
                    <Copy size={20} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                  )}
                </span>
              </div>

              <div className="relative z-10 w-12 h-12 rounded-full border-2 border-yellow-400/40 group-hover:border-black flex items-center justify-center group-hover:rotate-45 transition-all duration-300">
                <svg
                  className="w-5 h-5 text-yellow-400 group-hover:text-black transition-colors"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[120] bg-yellow-400 text-black px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest border-2 border-black shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-2 pointer-events-none"
          >
            <CheckCircle2 size={16} className="text-black" /> Email Copied to Clipboard!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-shrink-0 z-10">
        <div className="w-full overflow-hidden border-t-2 border-yellow-400/10 py-3">
          <div
            className="flex gap-12 whitespace-nowrap font-mono text-[min(1.5vh,0.9vw)] uppercase tracking-[0.2em] text-yellow-400/30"
            style={{ animation: "marquee 22s linear infinite" }}
          >
            {Array(6)
              .fill(MARQUEE_ITEMS)
              .flat()
              .map((item, i) => (
                <span key={i}>{item}&nbsp;&nbsp;·</span>
              ))}
          </div>
        </div>

        <div className="w-full border-t border-yellow-400/15 px-[6vw] py-4 flex items-center justify-between bg-yellow-400/5 text-yellow-400">
          <span className="font-black text-[min(1.8vh,1.1vw)] uppercase tracking-widest text-yellow-400">
            Suryaprakash S
          </span>
          <span className="font-mono text-[min(1.4vh,0.85vw)] text-yellow-400/50 uppercase tracking-widest">
            © 2026 · Built with React &amp; Motion
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[min(1.4vh,0.85vw)] text-yellow-400/50 uppercase tracking-widest">
              Designed &amp; Developed by
            </span>
            <span className="font-black text-[min(1.6vh,1vw)] uppercase tracking-widest text-yellow-400">
              Surya
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

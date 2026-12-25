import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useStoryScrollContainer } from "../scroll/StoryScrollContext";
import bill4food from "./Bill4Food.webp";
import bill4food1 from "./Bill4Food1.webp";

const METRICS = [
  { value: "Live & Deployed", label: "Status" },
  { value: "Real‑time", label: "Billing" },
  { value: "Digital", label: "Payments" },
];

const TAGS = ["React", "Payment Integration", "Real-time Billing", "Sri Eshwar"];

const TICKER_ITEMS = [
  "Live & Deployed",
  "Revenue Generating",
  "Sri Eshwar College",
  "Digital Cafeteria",
  "Real-time Billing",
  "Zero Cash",
  "Instant Receipts",
];

/**
 * FlagshipBill4FoodSection
 * Transition Mechanism: Horizontal Blueprint Spread Wipe.
 * Opens outward symmetrically from the vertical center seam (inset(0% 50%) → 0%)
 * flanked by parting black shutter bars, while the dual screenshots fan apart.
 */
export default function FlagshipBill4FoodSection() {
  const sectionRef = useRef(null);
  const containerRef = useStoryScrollContainer();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 230,
    damping: 32,
    mass: 0.2,
  });

  // Symmetrical center-out horizontal clip wipe (0% at snapped center 0.5)
  const clipInset = useTransform(
    progress,
    [0.08, 0.46, 0.56, 0.94],
    [
      "inset(0% 42% 0% 42%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 42% 0% 42%)",
    ]
  );

  // Parting vertical shutter seams hugging the spread opening
  const leftShutterX = useTransform(progress, [0.08, 0.46, 0.56, 0.94], ["-42vw", "-2vw", "-2vw", "-42vw"]);
  const rightShutterX = useTransform(progress, [0.08, 0.46, 0.56, 0.94], ["42vw", "2vw", "2vw", "42vw"]);
  const shutterOpacity = useTransform(progress, [0.06, 0.16, 0.43, 0.48, 0.54, 0.59, 0.88, 0.96], [0, 1, 1, 0, 0, 1, 1, 0]);

  const rupeeY = useTransform(progress, [0, 0.5, 1], ["12%", "0%", "-12%"]);
  const backCardX = useTransform(progress, [0.1, 0.48, 0.52, 0.9], [72, 0, 0, 56]);
  const backCardRotate = useTransform(progress, [0.1, 0.48, 0.52, 0.9], [14, 5, 5, 11]);
  const frontCardX = useTransform(progress, [0.1, 0.48, 0.52, 0.9], [-56, 0, 0, -40]);
  const frontCardRotate = useTransform(progress, [0.1, 0.48, 0.52, 0.9], [-11, -3, -3, -8]);

  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="flagship"
        aria-label="Flagship Project — Bill4Food"
        className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex items-center overflow-hidden bg-yellow-400 px-[6vw] text-black"
      >
        <div className="absolute right-[-4vw] bottom-0 pointer-events-none opacity-[0.05] leading-none select-none">
          <span className="text-[min(90vh,55vw)] font-black tracking-[-0.1em] text-black">₹</span>
        </div>
        <div className="flex flex-col gap-[4vh] max-w-[48vw] z-10">
          <FlagshipLeftColumn />
        </div>
        <div className="absolute right-[4vw] top-1/2 -translate-y-1/2 w-[44vw] h-[80vh] z-10 pointer-events-none">
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-black/10" style={{ transform: "rotate(5deg)" }}>
            <img src={bill4food1} alt="Bill4Food App" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-4 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.1)] border-2 border-black/25" style={{ transform: "rotate(-3deg)" }}>
            <img src={bill4food} alt="Bill4Food Dashboard" className="w-full h-full object-cover" />
          </div>
        </div>
        <FlagshipTicker />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="flagship"
      aria-label="Flagship Project — Bill4Food"
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden bg-black text-black"
    >
      {/* Parting blueprint shutter seam lines */}
      <motion.div
        aria-hidden="true"
        style={{ x: leftShutterX, opacity: shutterOpacity }}
        className="absolute inset-y-0 left-1/2 w-[4px] bg-yellow-400 z-30 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: rightShutterX, opacity: shutterOpacity }}
        className="absolute inset-y-0 right-1/2 w-[4px] bg-yellow-400 z-30 pointer-events-none"
      />

      {/* Symmetrical Horizontal Spread Layer */}
      <motion.div
        style={{ clipPath: clipInset }}
        className="relative w-full h-full flex items-center overflow-hidden bg-yellow-400 px-[6vw] will-change-[clip-path]"
      >
        <motion.div
          aria-hidden="true"
          style={{ y: rupeeY }}
          className="absolute right-[-4vw] bottom-0 pointer-events-none opacity-[0.05] leading-none select-none will-change-transform"
        >
          <span className="text-[min(90vh,55vw)] font-black tracking-[-0.1em] text-black">
            ₹
          </span>
        </motion.div>

        <div className="flex flex-col gap-[4vh] max-w-[48vw] z-10">
          <FlagshipLeftColumn />
        </div>

        {/* Right — Dual Counter-Fanning Screenshots */}
        <div className="absolute right-[4vw] top-1/2 -translate-y-1/2 w-[44vw] h-[80vh] z-10 pointer-events-none">
          <motion.div
            style={{ x: backCardX, rotate: backCardRotate, transformOrigin: "center center" }}
            className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-black/10 will-change-transform"
          >
            <img src={bill4food1} alt="Bill4Food App" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/5" />
          </motion.div>

          <motion.div
            style={{ x: frontCardX, rotate: frontCardRotate, transformOrigin: "center center" }}
            className="absolute inset-4 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.1)] border-2 border-black/25 will-change-transform"
          >
            <img src={bill4food} alt="Bill4Food Dashboard" className="w-full h-full object-cover" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-black/10" />
          </motion.div>
        </div>

        <FlagshipTicker />
      </motion.div>
    </section>
  );
}

function FlagshipLeftColumn() {
  return (
    <>
      <div className="flex items-center gap-4">
        <div className="h-[2px] w-10 bg-black" />
        <span className="text-black/60 font-mono text-[min(1.8vh,1.1vw)] uppercase tracking-[0.25em]">
          Flagship Project
        </span>
      </div>

      <div className="flex items-end leading-[0.8]">
        <h1 className="text-[min(30vh,14vw)] font-black tracking-[-0.08em] text-black">
          B
        </h1>
        <span className="text-[min(8vh,4.5vw)] font-bold ml-[1vw] mb-[2vh] text-black">
          ill4Food
        </span>
      </div>

      <div className="relative inline-flex self-start">
        <div className="relative px-5 py-2.5 border-4 border-black">
          <span className="text-[min(3vh,1.8vw)] font-black uppercase tracking-[0.2em] text-black leading-none">
            Revenue Generating
          </span>
          <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-[3px] border-l-[3px] border-black/50" />
          <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-[3px] border-r-[3px] border-black/50" />
          <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-[3px] border-l-[3px] border-black/50" />
          <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-[3px] border-r-[3px] border-black/50" />
        </div>
      </div>

      <p className="text-[min(2.4vh,1.5vw)] text-black/85 font-semibold leading-relaxed max-w-lg">
        A live payment &amp; billing platform built for Sri Eshwar College students.
        Real-time cafeteria transactions — no queues, no cash, no delays.
      </p>

      <div className="grid grid-cols-3 gap-4">
        {METRICS.map((stat, i) => (
          <div
            key={i}
            className="border border-black/20 rounded-xl p-4 flex flex-col gap-1 bg-black/5"
          >
            <span className="text-[min(2.8vh,1.7vw)] font-black text-black leading-none">
              {stat.value}
            </span>
            <span className="text-[min(1.6vh,0.9vw)] font-mono text-black/60 uppercase tracking-widest">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap">
        {TAGS.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-black/5 border border-black/25 text-black text-[min(1.4vh,0.85vw)] font-black rounded-full uppercase tracking-wide"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );
}

function FlagshipTicker() {
  return (
    <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-black/20 py-3 z-20">
      <div
        className="flex gap-12 whitespace-nowrap text-black/45 font-mono text-[min(1.6vh,1vw)] uppercase tracking-widest"
        style={{ animation: "marquee 18s linear infinite" }}
      >
        {Array(4)
          .fill(TICKER_ITEMS)
          .flat()
          .map((item, i) => (
            <span key={i}>{item} &nbsp;·</span>
          ))}
      </div>
    </div>
  );
}

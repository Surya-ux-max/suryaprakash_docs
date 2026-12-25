import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { GraduationCap, Building2 } from "lucide-react";
import { SketchLayer } from "../SketchLayer";
import { SKETCHES_BACK } from "../sketchData";
import { EDUCATION_DATA } from "./educationData";

const SEAM_EASE = [0.76, 0, 0.24, 1];
const FADE_EASE = [0.22, 1, 0.36, 1];

/**
 * EducationSection
 * Seamless continuation from the Bio Swiss 2×2 grid:
 * - On desktop/tablet (sm+), a 2-column curtain (#111111 | #f5be0b) matching
 *   Bio's exact bottom row lifts upward via scaleY to reveal Education cleanly.
 * - On mobile (<sm), a solid #f5be0b curtain matching Bio's Tile 04 lifts away.
 * - Zero text displacement or layout shift: only GPU scaleY/scaleX and opacity.
 * - Respects prefers-reduced-motion.
 */
export default function EducationSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeEducationIndex, setActiveEducationIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const scrollRoot = el.closest("main") || null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { root: scrollRoot, threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeEdu = EDUCATION_DATA[activeEducationIndex];
  const shown = isVisible || prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Education"
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex flex-col justify-center overflow-hidden bg-yellow-400 px-[6vw]"
    >
      {/* ── Bio → Education Seam Curtain (Matches Bio's exact bottom row) ── */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 pointer-events-none grid grid-cols-1 sm:grid-cols-2"
        >
          {/* Left panel matches Bio Tile 03 (#111111) on sm+, hidden on mobile */}
          <motion.div
            initial={false}
            animate={{ scaleY: shown ? 0 : 1 }}
            transition={{ duration: 0.52, ease: SEAM_EASE }}
            className="hidden sm:block origin-top bg-[#111111] border-r border-black"
          />
          {/* Right panel (full width on mobile) matches Bio Tile 04 (#f5be0b) */}
          <motion.div
            initial={false}
            animate={{ scaleY: shown ? 0 : 1 }}
            transition={{ duration: 0.52, delay: 0.06, ease: SEAM_EASE }}
            className="origin-top bg-[#f5be0b]"
          />
        </div>
      )}

      {/* Subtle top hairline seam rule drawing across when revealed */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: shown ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: 0.15, ease: SEAM_EASE }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-black origin-left z-20 pointer-events-none"
      />

      {/* Background Sketch Overlay */}
      <SketchLayer paths={SKETCHES_BACK} strokeColor="black" opacityMultiplier={0.3} />

      {/* Background Watermark */}
      <div className="absolute right-[-2vw] bottom-0 pointer-events-none opacity-[0.05] leading-none select-none">
        <h1 className="text-[min(90vh,55vw)] font-black tracking-[-0.1em] text-black">
          EDU
        </h1>
      </div>

      {/* Section Header */}
      <motion.div
        initial={false}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: shown ? 0.22 : 0, ease: FADE_EASE }}
        className="flex justify-between items-end leading-[0.8] mb-[4vh] z-10 select-none"
      >
        <div className="flex items-end">
          <h1 className="text-[min(20vh,12vw)] font-black tracking-[-0.08em] text-black">
            E
          </h1>
          <span className="text-[min(6vh,4vw)] font-bold ml-[1vw] mb-[1.5vh] text-black">
            ducation
          </span>
        </div>

        {/* Quick Stats Pill */}
        <div className="hidden sm:flex items-center gap-3 border-2 border-black px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-widest bg-yellow-400 text-black shadow-[3px_3px_0px_#000]">
          <GraduationCap size={16} /> 2021 — 2028 Academic Journey
        </div>
      </motion.div>

      {/* Interactive Layout Grid */}
      <motion.div
        initial={false}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.48, delay: shown ? 0.3 : 0, ease: FADE_EASE }}
        className="w-full h-[60vh] flex flex-col lg:flex-row items-center justify-between gap-8 z-10"
      >
        {/* Left Column: Interactive Timeline Switcher */}
        <div className="flex flex-col gap-4 w-full lg:w-[35%]">
          {EDUCATION_DATA.map((edu, idx) => {
            const isActive = activeEducationIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveEducationIndex(idx)}
                className={`group relative w-full border-4 border-black p-5 rounded-2xl text-left font-black transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-black text-yellow-400 -translate-y-1 shadow-[8px_8px_0px_#000]"
                    : "bg-transparent text-black hover:bg-black/5 hover:-translate-y-0.5 border-black/80"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`font-mono text-xs px-2.5 py-1 rounded-md border font-bold uppercase tracking-wider ${
                      isActive
                        ? "border-yellow-400/30 text-yellow-400/70 bg-yellow-400/10"
                        : "border-black/20 text-black/60"
                    }`}
                  >
                    {edu.period}
                  </span>
                  <span
                    className={`text-xs font-mono font-bold tracking-widest ${
                      isActive ? "text-yellow-400" : "text-black/50"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl uppercase tracking-tight font-black leading-tight mt-1">
                  {edu.type}
                </h3>
                <p
                  className={`text-xs font-medium mt-1 truncate ${
                    isActive ? "text-yellow-400/80" : "text-black/70"
                  }`}
                >
                  {edu.institution}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Education Card Display */}
        <div className="w-full lg:w-[60%] h-full flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEducationIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: FADE_EASE }}
              className="w-full bg-black text-yellow-400 p-8 sm:p-10 rounded-3xl border-4 border-black shadow-[12px_12px_0px_#000] flex flex-col justify-between relative overflow-hidden select-none min-h-[48vh]"
            >
              {/* Status Stamp Badge */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl border-2 border-yellow-400/20 bg-yellow-400/10 flex items-center justify-center text-yellow-400">
                    {activeEdu.type === "COLLEGE" ? (
                      <GraduationCap size={22} />
                    ) : (
                      <Building2 size={22} />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-yellow-400/60 uppercase tracking-widest block">
                      {activeEdu.period}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white leading-tight">
                      {activeEdu.institution}
                    </h4>
                  </div>
                </div>

                <span className="px-3 py-1 bg-yellow-400 text-black font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest rounded border-2 border-black shadow-[2px_2px_0px_#facc15] flex-shrink-0">
                  {activeEdu.status}
                </span>
              </div>

              {/* Highlight bar */}
              <div className="my-5 border-y border-yellow-400/15 py-3">
                <span className="font-mono text-xs text-yellow-400/50 uppercase tracking-widest block mb-1">
                  Focus &amp; Specialization
                </span>
                <p className="text-lg sm:text-xl font-bold text-yellow-400 tracking-tight">
                  {activeEdu.highlight}
                </p>
              </div>

              {/* Bullet Details */}
              <ul className="space-y-2 mb-6">
                {activeEdu.details.map((detail, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-start gap-2.5 text-sm text-yellow-400/80 leading-relaxed"
                  >
                    <span className="text-yellow-400 font-bold mt-1">▸</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {/* Skill Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {activeEdu.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 font-mono text-xs uppercase tracking-wider rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}

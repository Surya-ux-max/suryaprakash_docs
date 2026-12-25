import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useStoryScrollContainer } from "./StoryScrollContext";

/**
 * Directional camera & spatial presets for continuous scroll storytelling.
 * Every preset strictly resolves to identity (scale: 1, x: 0, y: 0, opacity: 1, radius: 0)
 * around scrollYProgress = 0.5 so text and layouts are razor-sharp when snapped.
 */
const CHAPTER_PRESETS = {
  sheet: {
    origin: "50% 50%",
    scale: [0.92, 1, 1, 0.91],
    x: ["0%", "0%", "0%", "0%"],
    y: ["4%", "0%", "0%", "-6%"],
    opacity: [0.45, 1, 1, 0.28],
    radius: [28, 0, 0, 28],
  },
  "zoom-bottom-left": {
    origin: "0% 100%",
    scale: [0.78, 1, 1, 1.06],
    x: ["-10%", "0%", "0%", "6%"],
    y: ["12%", "0%", "0%", "-8%"],
    opacity: [0.3, 1, 1, 0.3],
    radius: [36, 0, 0, 24],
  },
  "zoom-top-right": {
    origin: "100% 0%",
    scale: [0.8, 1, 1, 0.92],
    x: ["10%", "0%", "0%", "-6%"],
    y: ["-10%", "0%", "0%", "6%"],
    opacity: [0.28, 1, 1, 0.3],
    radius: [36, 0, 0, 24],
  },
  "zoom-center-portal": {
    origin: "50% 50%",
    scale: [0.72, 1, 1, 1.12],
    x: ["0%", "0%", "0%", "0%"],
    y: ["2%", "0%", "0%", "-2%"],
    opacity: [0.22, 1, 1, 0.26],
    radius: [40, 0, 0, 0],
  },
  "cinema-zoom-in": {
    origin: "50% 50%",
    scale: [1.14, 1, 1, 0.94],
    x: ["0%", "0%", "0%", "0%"],
    y: ["0%", "0%", "0%", "-4%"],
    opacity: [0.35, 1, 1, 0.3],
    radius: [0, 0, 0, 24],
  },
  "zoom-bottom-right": {
    origin: "100% 100%",
    scale: [0.8, 1, 1, 1.06],
    x: ["9%", "0%", "0%", "-6%"],
    y: ["12%", "0%", "0%", "-8%"],
    opacity: [0.28, 1, 1, 0.28],
    radius: [36, 0, 0, 24],
  },
  "zoom-top-left": {
    origin: "0% 0%",
    scale: [0.82, 1, 1, 0.92],
    x: ["-9%", "0%", "0%", "5%"],
    y: ["-10%", "0%", "0%", "6%"],
    opacity: [0.3, 1, 1, 0.3],
    radius: [36, 0, 0, 24],
  },
  "curtain-rise-finale": {
    origin: "50% 100%",
    scale: [0.9, 1, 1, 1],
    x: ["0%", "0%", "0%", "0%"],
    y: ["10%", "0%", "0%", "0%"],
    opacity: [0.32, 1, 1, 1],
    radius: [44, 0, 0, 0],
  },
};

/**
 * StoryChapter
 * Scroll-scrubbed storytelling wrapper for full-viewport snap sections.
 * Supports distinct directional zoom-in / dolly / sheet camera transitions
 * via `variant`, while guaranteeing zero layout or text distortion at rest.
 */
export default function StoryChapter({
  id,
  ariaLabel,
  className = "",
  sheetBg = "bg-yellow-400",
  stageBg = "bg-black",
  seamBarBg = "bg-black",
  seamColors = null,
  variant = "sheet",
  children,
}) {
  const sectionRef = useRef(null);
  const containerRef = useStoryScrollContainer();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.22,
  });

  const preset = CHAPTER_PRESETS[variant] || CHAPTER_PRESETS.sheet;

  const scale = useTransform(progress, [0, 0.46, 0.54, 1], preset.scale);
  const x = useTransform(progress, [0, 0.46, 0.54, 1], preset.x);
  const y = useTransform(progress, [0, 0.46, 0.54, 1], preset.y);
  const opacity = useTransform(progress, [0, 0.32, 0.62, 1], preset.opacity);
  const radius = useTransform(progress, [0, 0.44, 0.56, 1], preset.radius);

  const seamLineScaleX = useTransform(progress, [0.08, 0.48], [0, 1]);
  const seamLineOpacity = useTransform(progress, [0.05, 0.2, 0.55, 0.72], [0, 1, 1, 0]);
  const seamVeilScaleY = useTransform(progress, [0.1, 0.44], [1, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id={id}
        aria-label={ariaLabel}
        className={`h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden ${sheetBg} ${className}`}
      >
        {typeof children === "function" ? children({ progress: null }) : children}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={ariaLabel}
      className={`h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden ${stageBg}`}
    >
      <motion.div
        style={{
          scale,
          x,
          y,
          opacity,
          borderRadius: radius,
          transformOrigin: preset.origin,
        }}
        className={`relative w-full h-full overflow-hidden will-change-transform shadow-[0_-24px_80px_rgba(0,0,0,0.45)] ${sheetBg} ${className}`}
      >
        {/* Continuous top seam hairline rule */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: seamLineScaleX, opacity: seamLineOpacity }}
          className={`absolute top-0 left-0 right-0 h-[3px] origin-left z-30 pointer-events-none ${seamBarBg}`}
        />

        {/* Optional scroll-linked curtain veil matching previous section's bottom colors */}
        {seamColors && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: seamVeilScaleY, transformOrigin: "50% 0%" }}
            className="absolute inset-0 z-20 pointer-events-none grid grid-cols-1 sm:grid-cols-2 will-change-transform"
          >
            <div
              className="hidden sm:block border-r border-black/40"
              style={{ backgroundColor: seamColors.left }}
            />
            <div style={{ backgroundColor: seamColors.right }} />
          </motion.div>
        )}

        {typeof children === "function" ? children({ progress }) : children}
      </motion.div>
    </section>
  );
}

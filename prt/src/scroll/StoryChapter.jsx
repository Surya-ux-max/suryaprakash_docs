import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useStoryScrollContainer } from "./StoryScrollContext";

/**
 * StoryChapter
 * Scroll-scrubbed editorial storytelling wrapper for full-viewport snap sections.
 * Creates continuous Awwwards-style chapter depth inside <main>:
 * - Entering (0 → 0.5): rises as a rounded yellow sheet over a dark cinema void,
 *   flattening flush edge-to-edge (borderRadius → 0, scale → 1) the instant it snaps.
 * - Resting (0.5): locked strictly at scale 1, y 0, x 0, opacity 1 — zero text distortion.
 * - Exiting (0.5 → 1): recedes smoothly into depth (scale → 0.92, opacity → 0.3, y → -6%)
 *   as the next chapter glides up over it.
 *
 * Exposes `progress` (spring-smoothed 0→1 MotionValue) via render-prop `children`
 * so each section can drive differential parallax on watermarks and story accents.
 */
export default function StoryChapter({
  id,
  ariaLabel,
  className = "",
  sheetBg = "bg-yellow-400",
  stageBg = "bg-black",
  seamColors = null,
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

  // Gentle spring smoothing for silky wheel/trackpad momentum
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.22,
  });

  // Outer sheet transforms — strictly locked to identity at scrollYProgress = 0.5
  const scale = useTransform(progress, [0, 0.46, 0.54, 1], [0.92, 1, 1, 0.91]);
  const opacity = useTransform(progress, [0, 0.32, 0.62, 1], [0.45, 1, 1, 0.28]);
  const sheetY = useTransform(progress, [0, 0.46, 0.54, 1], ["4%", "0%", "0%", "-6%"]);
  const radius = useTransform(progress, [0, 0.44, 0.56, 1], [28, 0, 0, 28]);

  // Subtle top progress seam rule tracking chapter entry
  const seamLineScaleX = useTransform(progress, [0.08, 0.48], [0, 1]);
  const seamLineOpacity = useTransform(progress, [0.05, 0.2, 0.55, 0.72], [0, 1, 1, 0]);

  // Optional 2-column seam veil matching previous chapter's bottom colors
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
          opacity,
          y: sheetY,
          borderRadius: radius,
          transformOrigin: "50% 50%",
        }}
        className={`relative w-full h-full overflow-hidden will-change-transform shadow-[0_-24px_80px_rgba(0,0,0,0.45)] ${sheetBg} ${className}`}
      >
        {/* Continuous top seam hairline rule */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: seamLineScaleX, opacity: seamLineOpacity }}
          className="absolute top-0 left-0 right-0 h-[3px] bg-black origin-left z-30 pointer-events-none"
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

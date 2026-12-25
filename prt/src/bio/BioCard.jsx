import { motion, useReducedMotion } from "motion/react";

const WIPE_EASE = [0.76, 0, 0.24, 1];
const FADE_EASE = [0.22, 1, 0.36, 1];

/**
 * BioCard
 * Pure Swiss minimalist poster quadrant with non-destructive transitions:
 * - Zero layout shift: every tile frame and text line stays locked in exact position.
 * - Clean opacity entrance reveal (never clips or hides text inside transforms).
 * - Synchronized Yellow ↔ Black background curtain wipe + color transition on hover/tap.
 * - Subtle top hairline progress accent on active state.
 * - Respects prefers-reduced-motion.
 */
export default function BioCard({
  tile,
  index,
  isVisible,
  isActive,
  onPointerEnter,
  onTap,
}) {
  const prefersReducedMotion = useReducedMotion();
  const { id, headingLines, bodyParts, displayLines, layout, theme } = tile;
  const isSplit = layout === "split";
  const delay = prefersReducedMotion ? 0 : index * 0.08;

  return (
    <article
      onMouseEnter={onPointerEnter}
      onClick={onTap}
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden cursor-pointer ${theme.bg} px-4 sm:px-[2.6vw] py-3 sm:py-[2.6vh] select-none`}
    >
      {/* ── Background Color Inversion Curtain (Never affects layout) ────── */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ y: isActive ? "0%" : "101%" }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: WIPE_EASE }}
        className={`absolute inset-0 z-0 pointer-events-none ${theme.wipeBg}`}
      />

      {/* ── Top Hairline Accent Bar (Pure GPU scaleX, zero shift) ─────────── */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: isActive ? 1 : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: WIPE_EASE }}
        className={`absolute top-0 left-0 right-0 h-[3px] origin-left z-20 pointer-events-none ${theme.accentBar}`}
      />

      {/* ── Content Wrapper (Pure opacity fade — zero x/y text shifting) ─── */}
      <motion.div
        initial={false}
        animate={{ opacity: isVisible || prefersReducedMotion ? 1 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          delay: isVisible ? delay : 0,
          ease: FADE_EASE,
        }}
        className="relative z-10 w-full h-full flex flex-col justify-between min-h-0"
      >
        {/* Top Zone: Heading + Description (Left) | Numeral (Right) */}
        <div className="flex items-start justify-between gap-2 sm:gap-3 min-h-0">
          <div className="flex flex-col gap-1 sm:gap-[1.1vh] max-w-[72%] sm:max-w-[70%] min-w-0">
            <h2
              className={`font-black tracking-[-0.03em] leading-[1.04] text-[clamp(0.9rem,2.5vh,1.6rem)] transition-colors duration-300 ${
                isActive ? theme.headingActive : theme.heading
              }`}
            >
              <span className="inline sm:block mr-1.5 sm:mr-0">{headingLines[0]}</span>
              <span className="inline sm:block">{headingLines[1]}</span>
            </h2>

            <p
              className={`font-semibold leading-[1.32] sm:leading-[1.4] text-[clamp(0.7rem,1.65vh,1rem)] max-w-[30ch] transition-colors duration-300 ${
                isActive ? theme.bodyActive : theme.body
              }`}
            >
              {bodyParts.map((part, i) =>
                part.highlight ? (
                  <strong
                    key={i}
                    className={`transition-colors duration-300 ${
                      isActive ? theme.highlightActive : theme.highlight
                    }`}
                  >
                    {part.text}
                  </strong>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </div>

          <span
            className={`flex-shrink-0 font-black leading-[0.82] tracking-[-0.06em] tabular-nums text-[clamp(2.5rem,min(12.8vh,8vw),6.8rem)] transition-colors duration-300 ${
              isActive ? theme.numeralActive : theme.numeral
            }`}
          >
            {id}
          </span>
        </div>

        {/* Display Zone: Monumental Swiss Typography (Locked in place) */}
        <div className="flex items-end flex-1 min-h-0 pt-1">
          {isSplit ? (
            <p
              aria-label={displayLines.join("").replace("-", "")}
              className={`font-black leading-[0.86] tracking-[-0.065em] text-[clamp(1.85rem,min(12.6vh,7.8vw),7rem)] transition-colors duration-300 ${
                isActive ? theme.displayActive : theme.display
              }`}
            >
              <span className="inline sm:block">
                {displayLines[0].replace(/-$/, "")}
                <span className="hidden sm:inline">-</span>
              </span>
              <span className="inline sm:block sm:pl-[8%]">{displayLines[1]}</span>
            </p>
          ) : (
            <p
              className={`font-black leading-[0.84] tracking-[-0.065em] text-[clamp(2.15rem,min(17vh,10.4vw),10rem)] transition-colors duration-300 ${
                isActive ? theme.displayActive : theme.display
              }`}
            >
              {displayLines[0]}
            </p>
          )}
        </div>
      </motion.div>
    </article>
  );
}

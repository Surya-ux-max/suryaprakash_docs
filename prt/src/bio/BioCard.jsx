import { motion } from "motion/react";

const SWISS_EASE = [0.76, 0, 0.24, 1];
const TEXT_EASE = [0.22, 1, 0.36, 1];

/**
 * BioCard
 * Pure Swiss minimalist poster quadrant with reliable scroll-triggered
 * motion and synchronized Yellow ↔ Black wipe inversion on hover/tap.
 * Never uses clip-path on the observed container, so tiles can never stay hidden.
 */
export default function BioCard({
  tile,
  index,
  isVisible,
  isActive,
  isDimmed,
  onActivate,
  onToggle,
}) {
  const { id, headingLines, bodyParts, displayLines, layout, enterFrom, theme } = tile;
  const isSplit = layout === "split";
  const baseDelay = index * 0.08;

  return (
    <motion.article
      initial={false}
      animate={
        isVisible
          ? { opacity: isDimmed ? 0.65 : 1, x: 0, y: 0 }
          : { opacity: 0, x: enterFrom.x, y: enterFrom.y }
      }
      transition={{
        duration: isVisible ? 0.55 : 0.25,
        delay: isVisible && !isDimmed && !isActive ? baseDelay : 0,
        ease: TEXT_EASE,
      }}
      onMouseEnter={onActivate}
      onClick={onToggle}
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden cursor-pointer ${theme.bg} px-5 sm:px-[2.8vw] py-4 sm:py-[2.8vh] select-none`}
    >
      {/* ── Full-Surface Inverted Color Wipe Curtain (Hover / Tap) ───────── */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ y: isActive ? "0%" : "101%" }}
        transition={{ duration: 0.4, ease: SWISS_EASE }}
        className={`absolute inset-0 z-0 pointer-events-none ${theme.wipeBg}`}
      />

      {/* ── Top Zone: Heading + Description (Left) | Numeral (Right) ───── */}
      <div className="relative flex items-start justify-between gap-3 z-10 min-h-0">
        <div className="flex flex-col gap-1.5 sm:gap-[1.2vh] max-w-[70%]">
          <div className="overflow-hidden">
            <motion.h2
              initial={false}
              animate={isVisible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
              transition={{
                duration: 0.48,
                delay: isVisible ? baseDelay + 0.14 : 0,
                ease: TEXT_EASE,
              }}
              className={`font-black tracking-[-0.03em] leading-[1.03] text-[clamp(0.95rem,2.6vh,1.65rem)] transition-colors duration-300 ${
                isActive ? theme.headingActive : theme.heading
              }`}
            >
              <span className="inline sm:block mr-1.5 sm:mr-0">{headingLines[0]}</span>
              <span className="inline sm:block">{headingLines[1]}</span>
            </motion.h2>
          </div>

          <motion.p
            initial={false}
            animate={isVisible ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
            transition={{
              duration: 0.46,
              delay: isVisible ? baseDelay + 0.22 : 0,
              ease: TEXT_EASE,
            }}
            className={`font-semibold leading-[1.36] sm:leading-[1.42] text-[clamp(0.72rem,1.7vh,1.02rem)] max-w-[30ch] transition-colors duration-300 ${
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
          </motion.p>
        </div>

        {/* Giant Numeral — Masked Vertical Rise */}
        <motion.div
          initial={false}
          animate={{ y: isActive ? 4 : 0 }}
          transition={{ duration: 0.3, ease: TEXT_EASE }}
          className="flex-shrink-0 overflow-hidden leading-[0.85]"
        >
          <motion.span
            initial={false}
            animate={isVisible ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.52,
              delay: isVisible ? baseDelay + 0.1 : 0,
              ease: TEXT_EASE,
            }}
            className={`block font-black leading-[0.8] tracking-[-0.06em] tabular-nums text-[clamp(2.8rem,min(13.5vh,8.4vw),7rem)] transition-colors duration-300 ${
              isActive ? theme.numeralActive : theme.numeral
            }`}
          >
            {id}
          </motion.span>
        </motion.div>
      </div>

      {/* ── Display Zone: Monumental Swiss Typography (Masked Baseline) ─── */}
      <motion.div
        initial={false}
        animate={{ x: isActive ? 10 : 0 }}
        transition={{ duration: 0.4, ease: SWISS_EASE }}
        className="relative flex items-end flex-1 min-h-0 z-10"
      >
        {isSplit ? (
          <p
            aria-label={displayLines.join("").replace("-", "")}
            className={`font-black leading-[0.86] tracking-[-0.065em] text-[clamp(2rem,min(13.2vh,8.2vw),7.4rem)] transition-colors duration-300 ${
              isActive ? theme.displayActive : theme.display
            }`}
          >
            <span className="inline sm:block sm:overflow-hidden sm:pb-[0.04em]">
              <motion.span
                initial={false}
                animate={isVisible ? { y: "0%" } : { y: "110%" }}
                transition={{
                  duration: 0.55,
                  delay: isVisible ? baseDelay + 0.18 : 0,
                  ease: TEXT_EASE,
                }}
                className="inline-block"
              >
                {displayLines[0].replace(/-$/, "")}
                <span className="hidden sm:inline">-</span>
              </motion.span>
            </span>
            <span className="inline sm:block sm:overflow-hidden sm:pl-[8%] sm:pb-[0.16em]">
              <motion.span
                initial={false}
                animate={isVisible ? { y: "0%" } : { y: "110%" }}
                transition={{
                  duration: 0.58,
                  delay: isVisible ? baseDelay + 0.26 : 0,
                  ease: TEXT_EASE,
                }}
                className="inline-block"
              >
                {displayLines[1]}
              </motion.span>
            </span>
          </p>
        ) : (
          <div className="overflow-hidden pb-[0.16em]">
            <motion.p
              initial={false}
              animate={isVisible ? { y: "0%" } : { y: "110%" }}
              transition={{
                duration: 0.58,
                delay: isVisible ? baseDelay + 0.2 : 0,
                ease: TEXT_EASE,
              }}
              className={`font-black leading-[0.84] tracking-[-0.065em] text-[clamp(2.4rem,min(18.5vh,11.6vw),10.8rem)] transition-colors duration-300 ${
                isActive ? theme.displayActive : theme.display
              }`}
            >
              {displayLines[0]}
            </motion.p>
          </div>
        )}
      </motion.div>
    </motion.article>
  );
}

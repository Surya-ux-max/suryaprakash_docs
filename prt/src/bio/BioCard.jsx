import { motion } from "motion/react";

/**
 * BioCard
 * Single Swiss International Typographic Style poster quadrant.
 * Structure inspired directly by the 2×2 minimalist poster grid:
 * - Oversized index numeral anchored top-right (01–04)
 * - Stacked bold subhead + tight body copy anchored top-left
 * - Monumental tight-tracked grotesque display typography dominating the lower half
 * - Micro metadata labels tucked into the typographic negative space
 * - Crisp bottom anchor bar
 */
export default function BioCard({ tile, index }) {
  const { id, headingLines, body, displayLines, layout, microLabels, footer, theme } = tile;

  const isSplitVertical = layout === "split-vertical";
  const isSingleTopLabel = layout === "single-top-label";
  const isSingleBottomLabel = layout === "single-bottom-label";

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative w-full h-full flex flex-col justify-between overflow-hidden ${theme.bg} px-4 sm:px-[2.4vw] pt-3 sm:pt-[2.2vh] pb-2 sm:pb-[1.8vh] select-none`}
    >
      {/* Subtle Swiss hairline hover bar along top edge */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out ${
          id === "02" ? "bg-yellow-400" : id === "03" ? "bg-white" : "bg-black"
        }`}
      />

      {/* ── Top Zone: Subhead + Body (Left) & Oversized Numeral (Right) ── */}
      <div className="relative flex items-start justify-between gap-2 sm:gap-4 z-10 min-h-0">
        <div className="flex flex-col gap-1 sm:gap-[1.1vh] max-w-[68%] sm:max-w-[64%] pt-0.5 sm:pt-[0.8vh]">
          <h2
            className={`font-black tracking-[-0.03em] leading-[1.02] text-[clamp(0.85rem,2.3vh,1.5rem)] ${theme.heading}`}
          >
            {headingLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p
            className={`font-medium leading-[1.3] sm:leading-[1.36] text-[clamp(0.6rem,1.25vh,0.82rem)] max-w-[34ch] ${theme.body}`}
          >
            {body}
          </p>
        </div>

        {/* Giant Numeral */}
        <span
          className={`font-black leading-[0.8] tracking-[-0.06em] tabular-nums text-[clamp(2.8rem,min(13vh,8vw),6.8rem)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 ${theme.numeral}`}
        >
          {id}
        </span>
      </div>

      {/* ── Display Zone: Monumental Swiss Typography ────────────────────── */}
      <div className="relative flex flex-col justify-end flex-1 min-h-0 z-10 py-1 sm:py-[0.5vh]">
        {/* Tile 01: 2-line split with floating labels (like "Craf- / ting") */}
        {layout === "split" && (
          <div className="relative flex flex-col justify-end w-full">
            <span
              className={`self-center font-bold tracking-tight text-[clamp(0.6rem,1.55vh,1rem)] mb-0.5 sm:mb-[0.4vh] -ml-[6%] ${theme.micro}`}
            >
              {microLabels.above}
            </span>

            <div className="relative w-full">
              <p
                aria-label={displayLines.join("").replace("-", "")}
                className={`font-black leading-[0.82] tracking-[-0.065em] text-[clamp(2.1rem,min(12.2vh,7.6vw),6.6rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
              >
                <span className="block">{displayLines[0]}</span>
                <span className="relative flex items-start">
                  <span
                    className={`hidden sm:inline-block font-bold tracking-tight text-[clamp(0.65rem,1.45vh,0.95rem)] leading-none mr-[1.2vw] mt-[0.18em] flex-shrink-0 ${theme.micro}`}
                  >
                    {microLabels.left}
                  </span>
                  <span className="block ml-auto sm:ml-0">{displayLines[1]}</span>
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Tile 02: Single monumental word with label tucked above (like "Ideas") */}
        {isSingleTopLabel && (
          <div className="relative flex flex-col justify-end w-full">
            <span
              className={`self-center sm:ml-[18%] font-bold tracking-tight text-[clamp(0.6rem,1.55vh,1rem)] mb-0.5 sm:mb-[0.5vh] ${theme.micro}`}
            >
              {microLabels.above}
            </span>
            <p
              className={`font-black leading-[0.8] tracking-[-0.065em] text-[clamp(2.5rem,min(16vh,10.2vw),9.4rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              {displayLines[0]}
            </p>
          </div>
        )}

        {/* Tile 03: 2-line split with side micro-labels + rotated vertical word (like "Sha- / ping") */}
        {isSplitVertical && (
          <div className="relative flex flex-col justify-end w-full">
            <div className="flex items-center justify-between w-full mb-0.5 sm:mb-[0.6vh]">
              <span
                className={`font-bold tracking-tight text-[clamp(0.6rem,1.5vh,0.98rem)] ${theme.micro}`}
              >
                {microLabels.aboveLeft}
              </span>
              <span
                className={`font-bold tracking-tight text-[clamp(0.6rem,1.5vh,0.98rem)] ${theme.micro}`}
              >
                {microLabels.aboveRight}
              </span>
            </div>

            <div className="relative w-full">
              <p
                aria-label={displayLines.join("").replace("-", "")}
                className={`font-black leading-[0.82] tracking-[-0.065em] text-[clamp(2.2rem,min(13vh,8.4vw),7.6rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
              >
                <span className="block">{displayLines[0]}</span>
                <span className="flex items-end gap-1 sm:gap-[0.7vw] pl-[6%] sm:pl-[8%]">
                  <span
                    className={`hidden sm:inline-block font-bold tracking-tight text-[clamp(0.6rem,1.35vh,0.88rem)] leading-none mb-[0.12em] rotate-180 ${theme.micro}`}
                    style={{ writingMode: "vertical-rl" }}
                  >
                    {microLabels.vertical}
                  </span>
                  <span className="block">{displayLines[1]}</span>
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Tile 04: Single monumental word with label tucked beneath (like "Space") */}
        {isSingleBottomLabel && (
          <div className="relative flex flex-col justify-end w-full">
            <p
              className={`font-black leading-[0.82] tracking-[-0.065em] text-[clamp(2.6rem,min(17vh,11vw),10.2rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              {displayLines[0]}
            </p>
            <span
              className={`self-center font-bold tracking-tight text-[clamp(0.6rem,1.5vh,0.98rem)] mt-0.5 sm:mt-[0.5vh] ${theme.micro}`}
            >
              {microLabels.below}
            </span>
          </div>
        )}
      </div>

      {/* ── Footer Micro-Anchor Bar ──────────────────────────────────────── */}
      <footer
        className={`relative flex items-center justify-between pt-1 sm:pt-[0.6vh] border-t border-transparent z-10 text-[clamp(0.6rem,1.45vh,0.92rem)] leading-none ${theme.footer}`}
      >
        <span className="font-black tracking-tight">{footer.left}</span>
        <span className="font-mono text-[clamp(0.48rem,0.95vh,0.62rem)] opacity-55 tracking-widest">
          {footer.center}
        </span>
        <span className="font-bold tracking-tight">{footer.right}</span>
      </footer>
    </motion.article>
  );
}

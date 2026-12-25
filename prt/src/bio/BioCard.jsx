import { motion } from "motion/react";

/**
 * BioCard
 * Single Swiss International Typographic Style poster quadrant.
 * Balances iconic poster geometry (giant index numeral, monumental display words,
 * tight hairline grid) with high-legibility eyebrows, highlighted key phrases,
 * and sharp keyword badges so visitors never miss essential information.
 */
export default function BioCard({ tile, index }) {
  const {
    id,
    eyebrow,
    headingLines,
    bodyParts,
    keywords,
    displayLines,
    layout,
    microLabels,
    footer,
    theme,
  } = tile;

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
      className={`group relative w-full h-full flex flex-col justify-between overflow-hidden ${theme.bg} px-4 sm:px-[2.4vw] pt-2.5 sm:pt-[2.2vh] pb-2 sm:pb-[1.6vh] select-none`}
    >
      {/* Swiss hairline hover accent bar along top edge */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out ${theme.hoverBar}`}
      />

      {/* ── Top Zone: Eyebrow + Heading + Highlighted Body + Keywords | Numeral ── */}
      <div className="relative flex items-start justify-between gap-2 sm:gap-4 z-10 min-h-0">
        <div className="flex flex-col gap-1 sm:gap-[0.9vh] max-w-[74%] sm:max-w-[70%]">
          {/* Identifying Section Eyebrow */}
          <span
            className={`font-mono font-bold uppercase tracking-[0.18em] text-[clamp(0.5rem,1.05vh,0.7rem)] leading-none ${theme.eyebrow}`}
          >
            {eyebrow}
          </span>

          {/* Bold Subhead */}
          <h2
            className={`font-black tracking-[-0.03em] leading-[1.04] text-[clamp(0.9rem,2.35vh,1.5rem)] ${theme.heading}`}
          >
            <span className="inline sm:block mr-1.5 sm:mr-0">{headingLines[0]}</span>
            <span className="inline sm:block">{headingLines[1]}</span>
          </h2>

          {/* Readable Description with Highlighted Key Phrases */}
          <p
            className={`font-semibold leading-[1.32] sm:leading-[1.4] text-[clamp(0.68rem,1.55vh,0.96rem)] max-w-[38ch] ${theme.body}`}
          >
            {bodyParts.map((part, i) =>
              part.highlight ? (
                <strong key={i} className={theme.highlight}>
                  {part.text}
                </strong>
              ) : (
                <span key={i}>{part.text}</span>
              )
            )}
          </p>

          {/* Crisp Identifying Keyword Tags */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 pt-0.5 sm:pt-[0.4vh]">
            {keywords.map((keyword, i) => (
              <span
                key={keyword}
                className={`px-1.5 sm:px-2 py-0.5 font-mono font-bold uppercase tracking-[0.1em] text-[clamp(0.46rem,0.95vh,0.64rem)] leading-none whitespace-nowrap ${
                  i === 0 ? theme.tag : theme.tagOutline
                }`}
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Giant Top-Right Numeral */}
        <span
          className={`flex-shrink-0 font-black leading-[0.8] tracking-[-0.06em] tabular-nums text-[clamp(2.5rem,min(12.2vh,7.6vw),6.5rem)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 ${theme.numeral}`}
        >
          {id}
        </span>
      </div>

      {/* ── Display Zone: Monumental Swiss Typography ────────────────────── */}
      <div className="relative flex flex-col justify-end flex-1 min-h-0 z-10 py-0.5 sm:py-[0.4vh]">
        {/* Tile 01: 2-line split with identifying micro labels */}
        {layout === "split" && (
          <div className="relative flex flex-col justify-end w-full">
            <span
              className={`hidden sm:inline-block self-center font-mono font-bold uppercase tracking-[0.14em] text-[clamp(0.55rem,1.2vh,0.78rem)] mb-[0.4vh] -ml-[4%] ${theme.micro}`}
            >
              {microLabels.above}
            </span>

            <p
              aria-label={displayLines.join("").replace("-", "")}
              className={`font-black leading-[0.84] tracking-[-0.065em] text-[clamp(1.75rem,min(10.8vh,6.9vw),5.9rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              <span className="inline sm:block">
                {displayLines[0].replace(/-$/, "")}
                <span className="hidden sm:inline">-</span>
              </span>
              <span className="inline sm:flex sm:items-start">
                <span
                  className={`hidden sm:inline-block font-mono font-bold uppercase tracking-[0.12em] text-[clamp(0.55rem,1.15vh,0.75rem)] leading-none mr-[1.2vw] mt-[0.28em] flex-shrink-0 ${theme.micro}`}
                >
                  {microLabels.left}
                </span>
                <span className="inline sm:block">{displayLines[1]}</span>
              </span>
            </p>
          </div>
        )}

        {/* Tile 02: Single monumental word with identifying label above */}
        {isSingleTopLabel && (
          <div className="relative flex flex-col justify-end w-full">
            <span
              className={`hidden sm:inline-block self-start sm:ml-[22%] font-mono font-bold uppercase tracking-[0.14em] text-[clamp(0.55rem,1.2vh,0.78rem)] mb-[0.4vh] ${theme.micro}`}
            >
              {microLabels.above}
            </span>
            <p
              className={`font-black leading-[0.8] tracking-[-0.065em] text-[clamp(2rem,min(14.5vh,9.2vw),8.4rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              {displayLines[0]}
            </p>
          </div>
        )}

        {/* Tile 03: 2-line split with side micro-labels + rotated vertical label */}
        {isSplitVertical && (
          <div className="relative flex flex-col justify-end w-full">
            <div className="hidden sm:flex items-center justify-between w-full mb-[0.5vh]">
              <span
                className={`font-mono font-bold uppercase tracking-[0.14em] text-[clamp(0.55rem,1.2vh,0.78rem)] ${theme.micro}`}
              >
                {microLabels.aboveLeft}
              </span>
              <span
                className={`font-mono font-bold uppercase tracking-[0.14em] text-[clamp(0.55rem,1.2vh,0.78rem)] ${theme.micro}`}
              >
                {microLabels.aboveRight}
              </span>
            </div>

            <p
              aria-label={displayLines.join("").replace("-", "")}
              className={`font-black leading-[0.84] tracking-[-0.065em] text-[clamp(1.75rem,min(11.4vh,7.3vw),6.4rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              <span className="inline sm:block">
                {displayLines[0].replace(/-$/, "")}
                <span className="hidden sm:inline">-</span>
              </span>
              <span className="inline sm:flex sm:items-end sm:gap-[0.7vw] sm:pl-[8%]">
                <span
                  className={`hidden sm:inline-block font-mono font-bold uppercase tracking-[0.12em] text-[clamp(0.5rem,1.08vh,0.7rem)] leading-none mb-[0.15em] rotate-180 ${theme.micro}`}
                  style={{ writingMode: "vertical-rl" }}
                >
                  {microLabels.vertical}
                </span>
                <span className="inline sm:block">{displayLines[1]}</span>
              </span>
            </p>
          </div>
        )}

        {/* Tile 04: Single monumental word with identifying label beneath */}
        {isSingleBottomLabel && (
          <div className="relative flex flex-col justify-end w-full">
            <p
              className={`font-black leading-[0.82] tracking-[-0.065em] text-[clamp(2rem,min(15vh,9.6vw),8.8rem)] transition-transform duration-500 ease-out group-hover:translate-x-1 ${theme.display}`}
            >
              {displayLines[0]}
            </p>
            <span
              className={`hidden sm:inline-block self-center font-mono font-bold uppercase tracking-[0.14em] text-[clamp(0.55rem,1.2vh,0.78rem)] mt-[0.4vh] ${theme.micro}`}
            >
              {microLabels.below}
            </span>
          </div>
        )}
      </div>

      {/* ── Footer Micro-Anchor Bar ──────────────────────────────────────── */}
      <footer
        className={`relative flex items-center justify-between pt-1 sm:pt-[0.7vh] border-t ${theme.rule} z-10 font-mono text-[clamp(0.52rem,1.15vh,0.74rem)] leading-none ${theme.footer}`}
      >
        <span className="font-bold uppercase tracking-[0.1em]">{footer.left}</span>
        <span className="text-[clamp(0.46rem,0.92vh,0.6rem)] opacity-60 tracking-widest">
          {footer.center}
        </span>
        <span className="font-bold uppercase tracking-[0.08em]">{footer.right}</span>
      </footer>
    </motion.article>
  );
}

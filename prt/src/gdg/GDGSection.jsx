import { motion, useTransform } from "motion/react";
import StoryChapter from "../scroll/StoryChapter";
import AILogomark from "./AILogomark";
import CodeBrackets from "./CodeBrackets";
import GDGHeadline from "./GDGHeadline";

function GDGInner({ progress }) {
  if (progress) {
    return <GDGParallaxView progress={progress} />;
  }
  return <GDGStaticView />;
}

function GDGParallaxView({ progress }) {
  // Opposing horizontal framing — locks cleanly at x: 0, scale: 1 when snapped
  const leftX = useTransform(progress, [0, 0.48, 0.52, 1], [-44, 0, 0, -28]);
  const rightX = useTransform(progress, [0, 0.48, 0.52, 1], [44, 0, 0, 28]);
  const centerScale = useTransform(progress, [0, 0.48, 0.52, 1], [0.8, 1, 1, 0.86]);
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.02, 0.18, 0.04]);

  return (
    <>
      <GDGGrid />

      <motion.div
        aria-hidden="true"
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(250,204,21,0.18) 0%, transparent 70%)",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[75vh] pointer-events-none z-0"
      />

      <div className="w-full max-w-[1700px] flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-6 my-auto z-10">
        <motion.div
          style={{ x: leftX }}
          className="flex-1 flex justify-center lg:justify-start w-full will-change-transform"
        >
          <AILogomark />
        </motion.div>

        <motion.div
          style={{ scale: centerScale }}
          className="flex-shrink-0 flex items-center justify-center my-4 lg:my-0 will-change-transform"
        >
          <CodeBrackets />
        </motion.div>

        <motion.div
          style={{ x: rightX }}
          className="flex-1 flex justify-center lg:justify-end w-full will-change-transform"
        >
          <GDGHeadline />
        </motion.div>
      </div>
    </>
  );
}

function GDGStaticView() {
  return (
    <>
      <GDGGrid />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[75vh] pointer-events-none opacity-15 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(250,204,21,0.18) 0%, transparent 70%)",
        }}
      />
      <div className="w-full max-w-[1700px] flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-6 my-auto z-10">
        <div className="flex-1 flex justify-center lg:justify-start w-full">
          <AILogomark />
        </div>
        <div className="flex-shrink-0 flex items-center justify-center my-4 lg:my-0">
          <CodeBrackets />
        </div>
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <GDGHeadline />
        </div>
      </div>
    </>
  );
}

function GDGGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none opacity-[0.035] z-0"
      style={{
        backgroundImage:
          "linear-gradient(rgba(250,204,21,0.5) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(250,204,21,0.5) 1.5px, transparent 1.5px)",
        backgroundSize: "52px 52px",
      }}
    />
  );
}

/**
 * GDGSection
 * Google Developer Groups on Campus SECE section.
 * Dark chapter transition from the Intern NYC skyline with opposing horizontal
 * framing for the left AI logomark, center GDG `< >` brackets, and right headline.
 * Preserves exact wording (no new words added) and non-italic typography.
 */
export default function GDGSection() {
  return (
    <StoryChapter
      id="gdg"
      ariaLabel="Google Developer Groups on Campus SECE"
      sheetBg="bg-black"
      stageBg="bg-black"
      seamBarBg="bg-yellow-400"
      className="flex items-center justify-center px-[4vw] sm:px-[6vw] lg:px-[8vw] select-none text-yellow-400"
    >
      {({ progress }) => <GDGInner progress={progress} />}
    </StoryChapter>
  );
}

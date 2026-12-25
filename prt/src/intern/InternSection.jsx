import { useState } from "react";
import { motion, useTransform } from "motion/react";
import { Briefcase, ArrowUpRight } from "lucide-react";
import ABuilding from "./ABuilding";
import Clouds from "./Clouds";
import {
  NYCPreWarWaterTank,
  NYCChryslerSpire,
  NYCSlantedGlassTower,
  NYCEmpireStateTower,
  NYCDiamondCrown,
  NYCLoftWaterTank,
  DistantNYCSkyline,
} from "./NYCBuildings";
import InternCard from "./InternCard";
import StoryChapter from "../scroll/StoryChapter";
import { INTERN_DATA } from "./internData";

function InternInner({ progress }) {
  const [isBuildingHovered, setIsBuildingHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  const showDetails = isBuildingHovered || isPinned;

  const sharedProps = {
    showDetails,
    setIsBuildingHovered,
    setIsPinned,
  };

  if (progress) {
    return <InternParallaxView progress={progress} {...sharedProps} />;
  }

  return <InternStaticView {...sharedProps} />;
}

function InternParallaxView({
  progress,
  showDetails,
  setIsBuildingHovered,
  setIsPinned,
}) {
  // Multi-layer 2.5D architectural depth — every plane locks at exact 0 when snapped (0.5)
  const cloudsY = useTransform(progress, [0, 0.5, 1], ["-10%", "0%", "8%"]);
  const distantY = useTransform(progress, [0, 0.5, 1], ["14%", "0%", "-8%"]);
  const flankingY = useTransform(progress, [0, 0.5, 1], ["22%", "0%", "-10%"]);
  const heroY = useTransform(progress, [0, 0.48, 0.52, 1], ["28%", "0%", "0%", "-6%"]);
  const headerY = useTransform(progress, [0, 0.46, 0.54, 1], [20, 0, 0, -18]);

  return (
    <>
      <InternBackdrop />

      <motion.div
        aria-hidden="true"
        style={{ y: cloudsY }}
        className="absolute inset-0 z-10 pointer-events-none will-change-transform"
      >
        <Clouds />
      </motion.div>

      <motion.div
        style={{ y: headerY }}
        className="z-30 will-change-transform"
      >
        <InternHeader />
      </motion.div>

      <div className="relative flex-1 flex items-end justify-center z-20 w-full overflow-hidden my-[0.5vh]">
        <motion.div
          aria-hidden="true"
          style={{ y: distantY }}
          className="absolute inset-x-0 bottom-0 h-[48vh] pointer-events-none z-1 will-change-transform"
        >
          <DistantNYCSkyline />
        </motion.div>

        <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-7 xl:gap-8 h-[72vh] max-h-[580px] w-full max-w-[1600px] px-2">
          <motion.div
            style={{ y: flankingY }}
            className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0 will-change-transform"
          >
            <NYCPreWarWaterTank className="hidden sm:flex" />
            <NYCChryslerSpire />
            <NYCSlantedGlassTower className="hidden md:flex" />
          </motion.div>

          <motion.div
            style={{ y: heroY }}
            onMouseEnter={() => setIsBuildingHovered(true)}
            onMouseLeave={() => setIsBuildingHovered(false)}
            onClick={() => setIsPinned((prev) => !prev)}
            className="relative h-full flex-shrink-0 flex items-end justify-center w-[min(78vw,460px)] cursor-pointer will-change-transform"
            title="Agentic Monolith - Hover or click to inspect role details"
          >
            <ABuilding isHovered={showDetails} />
            <InternCard
              isOpen={showDetails}
              onClose={() => {
                setIsPinned(false);
                setIsBuildingHovered(false);
              }}
            />
          </motion.div>

          <motion.div
            style={{ y: flankingY }}
            className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0 will-change-transform"
          >
            <NYCEmpireStateTower />
            <NYCDiamondCrown className="hidden md:flex" />
            <NYCLoftWaterTank className="hidden sm:flex" />
          </motion.div>
        </div>
      </div>

      <InternFooter showDetails={showDetails} setIsPinned={setIsPinned} />
    </>
  );
}

function InternStaticView({ showDetails, setIsBuildingHovered, setIsPinned }) {
  return (
    <>
      <InternBackdrop />
      <Clouds className="z-10" />
      <InternHeader />

      <div className="relative flex-1 flex items-end justify-center z-20 w-full overflow-hidden my-[0.5vh]">
        <div className="absolute inset-x-0 bottom-0 h-[48vh] pointer-events-none z-1">
          <DistantNYCSkyline />
        </div>

        <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-7 xl:gap-8 h-[72vh] max-h-[580px] w-full max-w-[1600px] px-2">
          <div className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0">
            <NYCPreWarWaterTank className="hidden sm:flex" />
            <NYCChryslerSpire />
            <NYCSlantedGlassTower className="hidden md:flex" />
          </div>

          <div
            onMouseEnter={() => setIsBuildingHovered(true)}
            onMouseLeave={() => setIsBuildingHovered(false)}
            onClick={() => setIsPinned((prev) => !prev)}
            className="relative h-full flex-shrink-0 flex items-end justify-center w-[min(78vw,460px)] cursor-pointer"
            title="Agentic Monolith - Hover or click to inspect role details"
          >
            <ABuilding isHovered={showDetails} />
            <InternCard
              isOpen={showDetails}
              onClose={() => {
                setIsPinned(false);
                setIsBuildingHovered(false);
              }}
            />
          </div>

          <div className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0">
            <NYCEmpireStateTower />
            <NYCDiamondCrown className="hidden md:flex" />
            <NYCLoftWaterTank className="hidden sm:flex" />
          </div>
        </div>
      </div>

      <InternFooter showDetails={showDetails} setIsPinned={setIsPinned} />
    </>
  );
}

function InternBackdrop() {
  return (
    <>
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0"
        style={{
          backgroundImage:
            "linear-gradient(#000 1.5px, transparent 1.5px), linear-gradient(90deg, #000 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85vw] h-[75vh] pointer-events-none opacity-20 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.25) 0%, transparent 70%)",
        }}
      />
    </>
  );
}

function InternHeader() {
  return (
    <div className="flex justify-between items-end leading-[0.8] z-30 select-none">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-black/60">
          Chapter 04 — Experience
        </span>
        <div className="flex items-end">
          <h1 className="text-[min(18vh,11vw)] font-black tracking-[-0.08em] text-black drop-shadow-[2px_2px_0px_rgba(255,255,255,0.5)]">
            A
          </h1>
          <span className="text-[min(6vh,4vw)] font-bold ml-[1vw] mb-[1.5vh] text-black drop-shadow-[1px_1px_0px_rgba(255,255,255,0.4)]">
            gentic AI Intern
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 border-2 border-black px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-xs font-black uppercase tracking-widest bg-yellow-400 text-black shadow-[3px_3px_0px_#000]">
        <Briefcase size={15} /> {INTERN_DATA.role}
      </div>
    </div>
  );
}

function InternFooter({ showDetails, setIsPinned }) {
  return (
    <div className="flex justify-between items-center z-30 border-t-2 border-black/25 pt-2 text-black">
      <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
        <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
        <span className="opacity-70 hidden sm:inline">
          NYC Autonomous Headquarters // Sector 01
        </span>
      </div>

      <button
        onClick={() => setIsPinned((prev) => !prev)}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-xl font-mono text-xs font-black uppercase tracking-wider border-2 transition-all cursor-pointer ${
          showDetails
            ? "bg-black text-yellow-400 border-black shadow-[3px_3px_0px_#000]"
            : "bg-transparent text-black border-black hover:bg-black hover:text-yellow-400 shadow-[2px_2px_0px_#000]"
        }`}
      >
        <span>{showDetails ? "Close" : "Inspect Role"}</span>
        <ArrowUpRight size={14} />
      </button>
    </div>
  );
}

/**
 * InternSection
 * Chapter 04 — Rises out of Skills with multi-layer NYC skyline parallax
 * (clouds, distant silhouettes, flanking towers, apex "A" monolith) and
 * recedes seamlessly into the dark stage leading into GDG.
 */
export default function InternSection() {
  return (
    <StoryChapter
      id="intern"
      ariaLabel="Agentic AI Intern"
      className="flex flex-col justify-between px-[4vw] sm:px-[5vw] py-[3.5vh] select-none text-black"
    >
      {({ progress }) => <InternInner progress={progress} />}
    </StoryChapter>
  );
}

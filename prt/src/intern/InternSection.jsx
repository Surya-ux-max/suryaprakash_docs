import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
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
import { useStoryScrollContainer } from "../scroll/StoryScrollContext";
import { INTERN_DATA } from "./internData";

/**
 * InternSection
 * Transition Mechanism: NYC Skyline Construction Ascent → Midnight Nightfall.
 * - Entering from Skills: the ground horizon draws outward from center while the
 *   distant skyline, apex "A" monolith, and flanking Manhattan towers rise upward
 *   from the street baseline via staggered GPU scaleY (origin-bottom).
 * - Resting (0.5): every tower locks strictly to scaleY: 1 with full interactivity.
 * - Exiting into GDG: a smooth midnight scrim washes over the yellow skyline,
 *   dissolving daylight directly into GDG's solid black stage.
 */
export default function InternSection() {
  const sectionRef = useRef(null);
  const containerRef = useStoryScrollContainer();
  const prefersReducedMotion = useReducedMotion();
  const [isBuildingHovered, setIsBuildingHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  const showDetails = isBuildingHovered || isPinned;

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

  // Ground horizon draws outward from center
  const horizonScaleX = useTransform(progress, [0.05, 0.36], [0, 1]);

  // Inside-out skyline ascent (strictly 1.0 across snapped reading range 0.46–0.58)
  const distantScaleY = useTransform(progress, [0.06, 0.42], [0.22, 1]);
  const heroScaleY = useTransform(progress, [0.08, 0.44], [0.12, 1]);
  const innerTowersScaleY = useTransform(progress, [0.14, 0.46], [0.08, 1]);
  const outerTowersScaleY = useTransform(progress, [0.2, 0.48], [0.06, 1]);

  // Header & clouds settle crisply into the cleared sky
  const cloudsY = useTransform(progress, [0, 0.48, 0.56, 1], ["-18%", "0%", "0%", "-10%"]);
  const headerOpacity = useTransform(progress, [0.12, 0.42, 0.62, 0.92], [0, 1, 1, 0.25]);

  // Midnight dusk transition melting seamlessly into GDG's solid black stage
  const nightfallOpacity = useTransform(progress, [0.58, 0.96], [0, 0.94]);
  const skylineExitY = useTransform(progress, [0.56, 1], ["0%", "-6%"]);

  const sharedProps = {
    showDetails,
    setIsBuildingHovered,
    setIsPinned,
  };

  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="intern"
        aria-label="Agentic AI Intern"
        className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex flex-col justify-between overflow-hidden bg-yellow-400 px-[4vw] sm:px-[5vw] py-[3.5vh] select-none text-black"
      >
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
        <InternFooter {...sharedProps} />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="intern"
      aria-label="Agentic AI Intern"
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex flex-col justify-between overflow-hidden bg-yellow-400 px-[4vw] sm:px-[5vw] py-[3.5vh] select-none text-black"
    >
      <InternBackdrop />

      {/* Midnight nightfall scrim transitioning directly into GDG's black canvas */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: nightfallOpacity }}
        className="absolute inset-0 bg-black z-40 pointer-events-none"
      />

      {/* Storm Clouds drifting down cleanly into sky */}
      <motion.div
        aria-hidden="true"
        style={{ y: cloudsY }}
        className="absolute inset-0 z-10 pointer-events-none will-change-transform"
      >
        <Clouds />
      </motion.div>

      {/* Title fades cleanly in once sky clears */}
      <motion.div style={{ opacity: headerOpacity }} className="z-30">
        <InternHeader />
      </motion.div>

      {/* NYC Skyline Construction Stage */}
      <motion.div
        style={{ y: skylineExitY }}
        className="relative flex-1 flex items-end justify-center z-20 w-full overflow-hidden my-[0.5vh] will-change-transform"
      >
        {/* Distant Background Manhattan Silhouettes rising from baseline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: distantScaleY, transformOrigin: "50% 100%" }}
          className="absolute inset-x-0 bottom-0 h-[48vh] pointer-events-none z-1 will-change-transform"
        >
          <DistantNYCSkyline />
        </motion.div>

        {/* Continuous NYC Street Block */}
        <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-4 md:gap-6 lg:gap-7 xl:gap-8 h-[72vh] max-h-[580px] w-full max-w-[1600px] px-2">
          {/* West Manhattan Skyscrapers (Outer-to-Inner staggered rise) */}
          <div className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0">
            <motion.div
              style={{ scaleY: outerTowersScaleY, transformOrigin: "50% 100%" }}
              className="hidden sm:flex h-full items-end will-change-transform"
            >
              <NYCPreWarWaterTank />
            </motion.div>
            <motion.div
              style={{ scaleY: innerTowersScaleY, transformOrigin: "50% 100%" }}
              className="flex h-full items-end will-change-transform"
            >
              <NYCChryslerSpire />
            </motion.div>
            <motion.div
              style={{ scaleY: innerTowersScaleY, transformOrigin: "50% 100%" }}
              className="hidden md:flex h-full items-end will-change-transform"
            >
              <NYCSlantedGlassTower />
            </motion.div>
          </div>

          {/* Centerpiece Hero: Apex "A" Monolith (Card stays outside scaleY so it never squashes) */}
          <div
            onMouseEnter={() => setIsBuildingHovered(true)}
            onMouseLeave={() => setIsBuildingHovered(false)}
            onClick={() => setIsPinned((prev) => !prev)}
            className="relative h-full flex-shrink-0 flex items-end justify-center w-[min(78vw,460px)] cursor-pointer"
            title="Agentic Monolith - Hover or click to inspect role details"
          >
            <motion.div
              style={{ scaleY: heroScaleY, transformOrigin: "50% 100%" }}
              className="w-full h-full flex items-end justify-center will-change-transform"
            >
              <ABuilding isHovered={showDetails} />
            </motion.div>

            <InternCard
              isOpen={showDetails}
              onClose={() => {
                setIsPinned(false);
                setIsBuildingHovered(false);
              }}
            />
          </div>

          {/* East Manhattan Skyscrapers (Inner-to-Outer staggered rise) */}
          <div className="flex items-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 h-full flex-shrink-0">
            <motion.div
              style={{ scaleY: innerTowersScaleY, transformOrigin: "50% 100%" }}
              className="flex h-full items-end will-change-transform"
            >
              <NYCEmpireStateTower />
            </motion.div>
            <motion.div
              style={{ scaleY: innerTowersScaleY, transformOrigin: "50% 100%" }}
              className="hidden md:flex h-full items-end will-change-transform"
            >
              <NYCDiamondCrown />
            </motion.div>
            <motion.div
              style={{ scaleY: outerTowersScaleY, transformOrigin: "50% 100%" }}
              className="hidden sm:flex h-full items-end will-change-transform"
            >
              <NYCLoftWaterTank />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Center-Out Ground Horizon Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: horizonScaleX }}
        className="w-full h-[2px] bg-black origin-center z-30 pointer-events-none"
      />

      <InternFooter {...sharedProps} />
    </section>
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
    <div className="flex justify-between items-center z-30 pt-2 text-black">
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

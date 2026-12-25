import { useState } from "react";
import { motion, AnimatePresence, useTransform } from "motion/react";
import StoryChapter from "../scroll/StoryChapter";
import SkillCard from "./SkillCard";
import { SKILL_GROUPS } from "./skillsData";

function SkillsInner({ progress }) {
  const [activeSkillCategory, setActiveSkillCategory] = useState(0);

  if (progress) {
    return (
      <SkillsParallaxView
        progress={progress}
        activeSkillCategory={activeSkillCategory}
        setActiveSkillCategory={setActiveSkillCategory}
      />
    );
  }

  return (
    <SkillsStaticView
      activeSkillCategory={activeSkillCategory}
      setActiveSkillCategory={setActiveSkillCategory}
    />
  );
}

function SkillsParallaxView({
  progress,
  activeSkillCategory,
  setActiveSkillCategory,
}) {
  // Differential parallax depth as Skills rises over Education
  const watermarkY = useTransform(progress, [0, 0.5, 1], ["18%", "0%", "-14%"]);
  const watermarkX = useTransform(progress, [0, 0.5, 1], ["-5%", "0%", "5%"]);
  const headerY = useTransform(progress, [0, 0.48, 0.52, 1], [24, 0, 0, -20]);
  const consoleY = useTransform(progress, [0, 0.5, 0.54, 1], [44, 0, 0, -30]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ y: watermarkY, x: watermarkX }}
        className="absolute right-0 bottom-0 h-full flex items-end pointer-events-none opacity-5 z-0 will-change-transform"
      >
        <h1 className="text-[min(90vh,40vw)] font-black leading-none tracking-[-0.1em] select-none text-black">
          SKILLS
        </h1>
      </motion.div>

      <div className="relative z-10 w-full flex flex-col justify-center">
        <motion.div style={{ y: headerY }} className="will-change-transform">
          <SkillsHeader />
        </motion.div>

        <motion.div style={{ y: consoleY }} className="will-change-transform">
          <SkillsConsole
            activeSkillCategory={activeSkillCategory}
            setActiveSkillCategory={setActiveSkillCategory}
          />
        </motion.div>
      </div>
    </>
  );
}

function SkillsStaticView({ activeSkillCategory, setActiveSkillCategory }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 h-full flex items-end pointer-events-none opacity-5 z-0"
      >
        <h1 className="text-[min(90vh,40vw)] font-black leading-none tracking-[-0.1em] select-none text-black">
          SKILLS
        </h1>
      </div>
      <div className="relative z-10 w-full flex flex-col justify-center">
        <SkillsHeader />
        <SkillsConsole
          activeSkillCategory={activeSkillCategory}
          setActiveSkillCategory={setActiveSkillCategory}
        />
      </div>
    </>
  );
}

function SkillsHeader() {
  return (
    <div className="flex flex-col gap-2 leading-[0.8] mb-[6vh] select-none">
      <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-black/60">
        Chapter 03 — Arsenal
      </span>
      <div className="flex items-end">
        <h1 className="text-[min(20vh,12vw)] font-black tracking-[-0.08em] text-black">
          S
        </h1>
        <span className="text-[min(6vh,4vw)] font-bold ml-[1vw] mb-[1.5vh] text-black">
          kills
        </span>
      </div>
    </div>
  );
}

function SkillsConsole({ activeSkillCategory, setActiveSkillCategory }) {
  return (
    <div className="w-full h-[60vh] flex flex-col lg:flex-row items-center justify-between gap-8">
      {/* Left Column: Category Selector Buttons */}
      <div className="flex flex-col gap-4 lg:gap-6 w-full lg:w-[35%]">
        {SKILL_GROUPS.map((group, idx) => {
          const isActive = activeSkillCategory === idx;
          return (
            <button
              key={idx}
              onClick={() => setActiveSkillCategory(idx)}
              className={`group relative w-full border-4 border-black p-5 rounded-2xl text-left font-black transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-black text-yellow-400 translate-y-[-4px] shadow-[8px_8px_0px_#000]"
                  : "bg-transparent text-black hover:bg-black/5 hover:translate-y-[-2px]"
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="font-mono text-xs opacity-50 mb-1">
                    CATEGORY 0{idx + 1}
                  </span>
                  <span className="text-xl sm:text-2xl uppercase tracking-tight">
                    {group.category}
                  </span>
                </div>
                <span
                  className={`text-xl font-mono transition-transform duration-300 ${
                    isActive ? "translate-x-2" : "group-hover:translate-x-1"
                  }`}
                >
                  →
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Column: Dynamic Skills Cards Grid */}
      <div className="w-full lg:w-[60%] h-full flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkillCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full"
          >
            {SKILL_GROUPS[activeSkillCategory].items.map((item, i) => (
              <SkillCard key={i} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * SkillsSection
 * Chapter 03 — Rises smoothly as a rounded editorial sheet over the receding
 * Education chapter, with multi-layer scroll parallax on the watermark and console.
 */
export default function SkillsSection() {
  return (
    <StoryChapter
      id="skills"
      ariaLabel="Skills"
      className="flex flex-col justify-center px-[6vw]"
    >
      {({ progress }) => <SkillsInner progress={progress} />}
    </StoryChapter>
  );
}

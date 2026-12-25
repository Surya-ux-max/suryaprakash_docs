import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { Car, Bike, Mountain, UtensilsCrossed, Gamepad2, Globe2 } from "lucide-react";
import { useStoryScrollContainer } from "./scroll/StoryScrollContext";

const HOBBIES_DATA = [
  {
    icon: <Car className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Driving Cars",
    desc: "Exploring scenic routes and mastering manual transmissions on weekend drives. Passionate about road-tripping and machine mechanics.",
    color: "bg-yellow-400 text-black",
    isFavourite: true,
  },
  {
    icon: <Bike className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Bike Riding",
    desc: "Cruising winding roads and long-distance touring to find quiet retreats. Enjoying the raw connection with the elements and open road.",
    color: "bg-black text-yellow-400",
    isFavourite: true,
  },
  {
    icon: <Mountain className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Trekking",
    desc: "Conquering mountain trails, stargazing, and enjoying the peaceful wilderness. Passionate about leave-no-trace outdoor ethics.",
    color: "bg-yellow-400 text-black",
    isFavourite: false,
  },
  {
    icon: <UtensilsCrossed className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Cooking",
    desc: "Experimenting with fusion recipes, perfecting knife skills, and baking desserts. A culinary workspace is my favorite sandbox.",
    color: "bg-black text-yellow-400",
    isFavourite: false,
  },
  {
    icon: <Gamepad2 className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Video Games",
    desc: "Immersing in deep role-playing stories, analyzing level design, and playing tactical multiplayer shooters with friends.",
    color: "bg-yellow-400 text-black",
    isFavourite: true,
  },
  {
    icon: <Globe2 className="w-12 h-12 lg:w-16 lg:h-16" />,
    title: "Geopolitics",
    desc: "Analyzing international relations, global trade flows, tech diplomacy, and modern history map changes.",
    color: "bg-black text-yellow-400",
    isFavourite: false,
  },
];

/**
 * Hobbies
 * Transition Mechanism: 3D Perspective Page-Flip Hinge.
 * The entire yellow plane swings forward on a top horizontal hinge
 * (rotateX: 18deg → 0deg → -14deg) like flipping a heavy glossy print page flat,
 * with the detail panel swinging gently on rotateY and staggered tile depth.
 */
export default function Hobbies() {
  const sectionRef = useRef(null);
  const containerRef = useStoryScrollContainer();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilts, setTilts] = useState({});

  const { scrollYProgress } = useScroll({
    container: containerRef ?? undefined,
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.25,
  });

  // 3D hinged book/magazine page flip — perfectly flat (0deg) when snapped
  const planeRotateX = useTransform(progress, [0.05, 0.48, 0.54, 0.95], [16, 0, 0, -12]);
  const planeOpacity = useTransform(progress, [0.05, 0.3, 0.72, 0.98], [0.35, 1, 1, 0.35]);
  const panelRotateY = useTransform(progress, [0.08, 0.48, 0.54, 0.92], [-14, 0, 0, 10]);
  const watermarkX = useTransform(progress, [0, 0.5, 1], ["-14%", "0%", "14%"]);
  const row1Y = useTransform(progress, [0.08, 0.48, 0.54, 0.92], [32, 0, 0, -24]);
  const row2Y = useTransform(progress, [0.12, 0.5, 0.56, 0.94], [58, 0, 0, -40]);

  const handleMouseMove = (e, index) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setTilts((prev) => ({
      ...prev,
      [index]: {
        rotateX: -(y / (box.height / 2)) * 12,
        rotateY: (x / (box.width / 2)) * 12,
      },
    }));
  };

  const handleMouseLeave = (index) => {
    setTilts((prev) => ({ ...prev, [index]: { rotateX: 0, rotateY: 0 } }));
  };

  const gridProps = {
    activeIndex,
    setActiveIndex,
    tilts,
    handleMouseMove,
    handleMouseLeave,
  };

  if (prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        id="hobbies"
        aria-label="Hobbies"
        className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative flex flex-col justify-center overflow-hidden bg-yellow-400 px-[6vw] select-none"
      >
        <HobbiesHeader />
        <div className="flex flex-col lg:flex-row items-center justify-between w-full h-[65vh] mt-[8vh] gap-8 lg:gap-[4vw] z-10">
          <div className="w-full lg:w-[42%] h-[26vh] lg:h-[50vh] flex flex-col justify-center">
            <HobbyDetailPanel activeIndex={activeIndex} />
          </div>
          <div className="w-full lg:w-[55%]">
            <HobbiesGrid {...gridProps} />
          </div>
        </div>
        <div className="absolute left-0 bottom-0 pointer-events-none opacity-5">
          <h1 className="text-[min(80vh,40vw)] font-black leading-none tracking-[-0.1em] select-none">
            LIVE
          </h1>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="hobbies"
      aria-label="Hobbies"
      style={{ perspective: "1500px" }}
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden bg-black select-none"
    >
      <motion.div
        style={{
          rotateX: planeRotateX,
          opacity: planeOpacity,
          transformOrigin: "50% 0%",
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex flex-col justify-center overflow-hidden bg-yellow-400 px-[6vw] will-change-transform"
      >
        <HobbiesHeader />

        <div className="flex flex-col lg:flex-row items-center justify-between w-full h-[65vh] mt-[8vh] gap-8 lg:gap-[4vw] z-10">
          <motion.div
            style={{
              rotateY: panelRotateY,
              transformPerspective: 1000,
              transformOrigin: "left center",
            }}
            className="w-full lg:w-[42%] h-[26vh] lg:h-[50vh] flex flex-col justify-center will-change-transform"
          >
            <HobbyDetailPanel activeIndex={activeIndex} />
          </motion.div>

          <div className="w-full lg:w-[55%]">
            <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-4">
              {HOBBIES_DATA.map((hobby, i) => (
                <motion.div
                  key={i}
                  style={{ y: i < 3 ? row1Y : row2Y }}
                  className="will-change-transform"
                >
                  <HobbyTile
                    hobby={hobby}
                    index={i}
                    isActive={activeIndex === i}
                    tilt={tilts[i] || { rotateX: 0, rotateY: 0 }}
                    onMouseMove={(e) => handleMouseMove(e, i)}
                    onMouseLeave={() => handleMouseLeave(i)}
                    onClick={() => setActiveIndex(i)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ x: watermarkX }}
          className="absolute left-0 bottom-0 pointer-events-none opacity-5 will-change-transform"
        >
          <h1 className="text-[min(80vh,40vw)] font-black leading-none tracking-[-0.1em] select-none">
            LIVE
          </h1>
        </motion.div>
      </motion.div>
    </section>
  );
}

function HobbiesHeader() {
  return (
    <div className="absolute top-[6vh] left-[6vw] z-20 flex items-end leading-[0.8]">
      <h1 className="text-[min(18vh,10vw)] font-black tracking-[-0.08em]">H</h1>
      <span className="text-[min(6vh,3.5vw)] font-bold ml-[1vw] mb-[1.2vh]">
        obbies
      </span>
    </div>
  );
}

function HobbyDetailPanel({ activeIndex }) {
  const activeHobby = HOBBIES_DATA[activeIndex];
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -15, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="w-full h-full bg-black text-yellow-400 p-6 lg:p-10 rounded-[32px] border-4 border-black shadow-[12px_12px_0px_0px_#000] flex flex-col justify-between relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#facc15_1px,transparent_1px),linear-gradient(to_bottom,#facc15_1px,transparent_1px)] bg-[size:16px_16px]" />

        <div className="relative z-10 flex flex-col gap-3 lg:gap-6">
          <div className="flex items-center justify-between">
            {activeHobby.isFavourite ? (
              <div className="flex items-center gap-2 bg-yellow-400 text-black px-3.5 py-1 rounded-full font-mono text-[10px] lg:text-xs font-black uppercase tracking-wider">
                ★ Favourite Hobby
              </div>
            ) : (
              <div className="flex items-center gap-2 border border-yellow-400/30 px-3.5 py-1 rounded-full font-mono text-[10px] lg:text-xs text-yellow-400/70 uppercase tracking-wider">
                Hobby
              </div>
            )}
            <div className="text-yellow-400/60 hidden lg:block">
              {activeHobby.icon}
            </div>
          </div>

          <h3 className="text-3xl lg:text-5xl font-black uppercase tracking-tight leading-none text-yellow-400">
            {activeHobby.title}
          </h3>

          <p className="text-xs lg:text-lg text-yellow-400/80 font-semibold leading-relaxed line-clamp-3 lg:line-clamp-none">
            {activeHobby.desc}
          </p>
        </div>

        <div className="relative z-10 border-t border-yellow-400/20 pt-4 flex items-center justify-between text-[10px] font-mono text-yellow-400/40 uppercase tracking-widest mt-auto">
          <span>STATUS: ACTIVE</span>
          <span>SECE // SURYA_UX_MAX</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function HobbiesGrid({
  activeIndex,
  setActiveIndex,
  tilts,
  handleMouseMove,
  handleMouseLeave,
}) {
  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-4">
      {HOBBIES_DATA.map((hobby, i) => (
        <HobbyTile
          key={i}
          hobby={hobby}
          index={i}
          isActive={activeIndex === i}
          tilt={tilts[i] || { rotateX: 0, rotateY: 0 }}
          onMouseMove={(e) => handleMouseMove(e, i)}
          onMouseLeave={() => handleMouseLeave(i)}
          onClick={() => setActiveIndex(i)}
        />
      ))}
    </div>
  );
}

function HobbyTile({ hobby, isActive, tilt, onMouseMove, onMouseLeave, onClick }) {
  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: "preserve-3d",
        perspective: "800px",
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      className={`aspect-square rounded-3xl flex flex-col items-center justify-center gap-3 lg:gap-4 cursor-pointer border-4 border-black transition-all duration-200 select-none relative ${
        isActive
          ? `${hobby.color} shadow-[8px_8px_0px_0px_#000] scale-[1.04]`
          : "bg-transparent text-black/60 border-black/30 shadow-none hover:border-black hover:text-black hover:bg-black/5 hover:shadow-[4px_4px_0px_0px_#000]"
      }`}
    >
      <div
        style={{ transform: "translateZ(25px)" }}
        className="transition-transform duration-200"
      >
        {hobby.icon}
      </div>
      <h3
        style={{ transform: "translateZ(15px)" }}
        className="text-xs sm:text-sm lg:text-lg font-black uppercase tracking-tight text-center px-2"
      >
        {hobby.title}
      </h3>
    </motion.div>
  );
}

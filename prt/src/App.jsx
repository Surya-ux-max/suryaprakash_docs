import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import pic from "./images/pic.webp";
import { StoryScrollContext } from "./scroll/StoryScrollContext";
import BioSection from "./bio/BioSection";
import EducationSection from "./education/EducationSection";
import SkillsSection from "./skills/SkillsSection";
import InternSection from "./intern/InternSection";
import GDGSection from "./gdg/GDGSection";
import AchievementsSection from "./AchievementsSection";
import CertificatesSection from "./CertificatesSection";
import ProfilesSection from "./ProfilesSection";
import ProjectsVideoSection from "./projects/ProjectsVideoSection";
import FlagshipBill4FoodSection from "./projects/FlagshipBill4FoodSection";
import Hobbies from "./Hobbies";
import ConnectSection from "./connect/ConnectSection";
import RotatingText from "./RotatingText";
import { HelloIntro } from "./HelloIntro";
import ResumeDrawer from "./ResumeDrawer";
import { SketchLayer } from "./SketchLayer";
import { SKETCHES_BACK, SKETCHES_FRONT } from "./sketchData";

const ROLES = [
  "SURYAPRAKASH",
  "AI ENGINEER",
  "WEB DEVELOPER",
  "RAG SPECIALIST",
];

function App() {
  const mainRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIntro] = useState(() => {
    try {
      const lastIntroTime = localStorage.getItem("lastIntroTime");
      const now = Date.now();
      const cooldown = 1 * 60 * 1000;
      const shouldShow = !lastIntroTime || now - parseInt(lastIntroTime, 10) > cooldown;
      if (shouldShow) {
        localStorage.setItem("lastIntroTime", now.toString());
      }
      return shouldShow;
    } catch {
      return false;
    }
  });

  return (
    <>
      {showIntro && <HelloIntro />}
      <ResumeDrawer />
      <StoryScrollContext.Provider value={mainRef}>
        <main
          ref={mainRef}
          className="relative h-screen w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-yellow-400 select-none scroll-smooth text-black"
        >
          {/* Chapter 00 — Hero */}
          <section className="h-screen w-full snap-start relative flex items-center overflow-hidden">
            <SketchLayer paths={SKETCHES_BACK} strokeColor="black" opacityMultiplier={0.7} />
            <SketchLayer paths={SKETCHES_FRONT} strokeColor="black" opacityMultiplier={0.7} className="z-[15]" />

            <div className="flex items-end whitespace-nowrap px-[4vw] z-10 w-full max-w-[65vw]">
              <div className="relative flex items-end">
                <div className="relative">
                  <AnimatePresence mode="wait">
                    <motion.h1
                      key={currentIndex}
                      initial={{ y: "20%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-20%", opacity: 0 }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                      className="text-[min(80vh,40vw)] font-black leading-[0.8] tracking-[-0.08em]"
                    >
                      {ROLES[currentIndex][0]}
                    </motion.h1>
                  </AnimatePresence>
                </div>

                <div className="flex flex-col ml-[3vw] mb-[6vh] flex-grow min-w-0">
                  <RotatingText
                    texts={ROLES.map((role) => role.slice(1))}
                    onNext={setCurrentIndex}
                    mainClassName="text-[min(10vh,6vw)] font-bold overflow-visible whitespace-nowrap"
                    staggerFrom="last"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-120%", opacity: 0 }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-visible pb-0.5 sm:pb-1 md:pb-1"
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={2500}
                    splitBy="characters"
                    auto
                    loop
                  />
                  <div className="flex gap-4 mt-6">
                    <span className="px-3 py-1.5 bg-black text-yellow-400 rounded text-[min(2.2vh,1.8vw)] font-mono tracking-widest">
                      PORTFOLIO
                    </span>
                    <span className="px-3 py-1.5 bg-black text-yellow-400 rounded text-[min(2.2vh,1.8vw)] font-mono tracking-widest">
                      2026
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute right-0 bottom-0 h-full flex items-end pointer-events-none pb-[4vh]">
              <img
                src={pic}
                alt="Suryaprakash"
                className="h-[85vh] max-w-[45vw] object-contain object-right-bottom"
              />
            </div>
          </section>

          <BioSection />
          <EducationSection />
          <SkillsSection />
          <InternSection />
          <GDGSection />
          <AchievementsSection />
          <CertificatesSection />
          <ProfilesSection />
          <ProjectsVideoSection />
          <FlagshipBill4FoodSection />
          <Hobbies />
          <ConnectSection />
        </main>
      </StoryScrollContext.Provider>
    </>
  );
}

export default App;

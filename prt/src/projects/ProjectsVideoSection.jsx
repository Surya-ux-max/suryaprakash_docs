import { motion, useTransform } from "motion/react";
import { Bot } from "lucide-react";
import StoryChapter from "../scroll/StoryChapter";
import survexVideo from "./video.mp4";

function ProjectsVideoInner({ progress }) {
  if (progress) {
    return <ProjectsVideoParallaxView progress={progress} />;
  }
  return <ProjectsVideoStaticView />;
}

function ProjectsVideoParallaxView({ progress }) {
  // IMAX dolly-out zoom: video pulls back smoothly to reveal the full frame
  const videoScale = useTransform(progress, [0, 0.5, 1], [1.26, 1, 1.12]);
  const titleX = useTransform(progress, [0, 0.48, 0.52, 1], [-48, 0, 0, -24]);
  const titleY = useTransform(progress, [0, 0.48, 0.52, 1], [-28, 0, 0, -18]);

  return (
    <>
      <div className="absolute inset-0 z-0 select-none pointer-events-none bg-black overflow-hidden">
        <motion.video
          style={{ scale: videoScale }}
          src={survexVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="w-full h-full object-cover opacity-100 will-change-transform"
        />
      </div>

      <motion.div
        style={{ x: titleX, y: titleY }}
        className="absolute top-[8vh] left-[6vw] z-20 flex items-end leading-[0.8] text-white select-none pointer-events-none will-change-transform"
      >
        <h1 className="text-[min(20vh,12vw)] font-black tracking-[-0.08em] text-white">
          P
        </h1>
        <span className="text-[min(6vh,4vw)] font-bold ml-[1vw] mb-[1.5vh] text-white">
          rojects
        </span>
      </motion.div>

      <div className="absolute bottom-[10%] right-[8.5%] z-30 flex items-center justify-center w-14 h-14 bg-black/85 border-2 border-white/20 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-white select-none pointer-events-none transition-all duration-300">
        <Bot className="w-6 h-6 text-white animate-pulse" />
      </div>
    </>
  );
}

function ProjectsVideoStaticView() {
  return (
    <>
      <div className="absolute inset-0 z-0 select-none pointer-events-none bg-black">
        <video
          src={survexVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="w-full h-full object-cover opacity-100"
        />
      </div>

      <div className="absolute top-[8vh] left-[6vw] z-20 flex items-end leading-[0.8] text-white select-none pointer-events-none">
        <h1 className="text-[min(20vh,12vw)] font-black tracking-[-0.08em] text-white">
          P
        </h1>
        <span className="text-[min(6vh,4vw)] font-bold ml-[1vw] mb-[1.5vh] text-white">
          rojects
        </span>
      </div>

      <div className="absolute bottom-[10%] right-[8.5%] z-30 flex items-center justify-center w-14 h-14 bg-black/85 border-2 border-white/20 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-white select-none pointer-events-none transition-all duration-300">
        <Bot className="w-6 h-6 text-white animate-pulse" />
      </div>
    </>
  );
}

export default function ProjectsVideoSection() {
  return (
    <StoryChapter
      id="projects"
      ariaLabel="Projects"
      variant="cinema-zoom-in"
      sheetBg="bg-black"
      stageBg="bg-black"
      seamBarBg="bg-yellow-400"
      className="flex flex-col justify-center"
    >
      {({ progress }) => <ProjectsVideoInner progress={progress} />}
    </StoryChapter>
  );
}

import { useState } from "react";
import { motion } from "motion/react";

export default function SkillCard({ item, index }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const rotX = -(y / (box.height / 2)) * 12;
    const rotY = (x / (box.width / 2)) * 12;
    setTilt({ rotateX: rotX, rotateY: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: "800px",
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      whileHover={{ y: -6 }}
      className="bg-black text-yellow-400 p-6 rounded-3xl border-[3px] border-black hover:border-yellow-400 shadow-[8px_8px_0px_#000] flex flex-col justify-between h-[34vh] relative overflow-hidden group select-none transition-colors duration-300"
    >
      {/* Laser scan line overlay */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-yellow-400/30 group-hover:animate-[scan_1.5s_ease-in-out_infinite] z-0" />

      <div className="flex flex-col gap-3 z-10" style={{ transform: "translateZ(20px)" }}>
        <div className="flex justify-between items-start">
          <div className="text-yellow-400 w-12 h-12 flex items-center justify-center border-2 border-yellow-400/20 rounded-2xl bg-yellow-400/5 group-hover:scale-105 transition-transform duration-300">
            {item.icon}
          </div>
          <span className="font-mono text-[9px] text-yellow-400/40 border border-yellow-400/20 px-2 py-0.5 rounded-md uppercase tracking-wider">
            SKL-0{index + 1}
          </span>
        </div>

        <h4 className="text-lg font-black uppercase tracking-tight leading-tight mt-1">
          {item.title}
        </h4>
        <p className="text-[11px] font-semibold leading-relaxed opacity-75">
          {item.desc}
        </p>
      </div>

      {/* Segmented LED matrix loading bar */}
      <div className="flex flex-col gap-1 mt-auto z-10" style={{ transform: "translateZ(10px)" }}>
        <div className="flex gap-1.5 mt-1 w-full">
          {Array.from({ length: 8 }).map((_, idx) => (
            <motion.div
              key={idx}
              initial={{ backgroundColor: "rgba(250,204,21,0.06)" }}
              animate={{ backgroundColor: "#facc15" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0.1 + idx * 0.04,
              }}
              className="h-2 flex-1 rounded-[1px]"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

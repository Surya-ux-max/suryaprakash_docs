import { motion, useTransform } from "motion/react";
import StoryChapter from "./scroll/StoryChapter";
import CardSwap, { Card } from "./CardSwap";

import certNvidia from "./certificates/Nvidia - RAD.webp";
import certServicenow from "./certificates/Servicenow.webp";
import certGuidewire from "./certificates/guidewire.webp";
import certPowerBI from "./certificates/powerbi.webp";

const CERT_DATA = [
  {
    title: "NVIDIA RAD - LLMs",
    issuer: "NVIDIA",
    year: "2026",
    color: "#76B900",
    image: certNvidia,
  },
  {
    title: "ServiceNow CSA",
    issuer: "ServiceNow",
    year: "2025",
    color: "#81B5A1",
    image: certServicenow,
  },
  {
    title: "Guidewire",
    issuer: "Guidewire Software",
    year: "2025",
    color: "#F4A825",
    image: certGuidewire,
  },
  {
    title: "Power BI",
    issuer: "Microsoft",
    year: "2024",
    color: "#F2C811",
    image: certPowerBI,
  },
];

function CertificatesInner({ progress }) {
  if (progress) {
    return <CertificatesParallaxView progress={progress} />;
  }
  return <CertificatesStaticView />;
}

function CertificatesParallaxView({ progress }) {
  // Top-right diagonal zoom with independent depth on sidebar and CardSwap
  const watermarkScale = useTransform(progress, [0, 0.5, 1], [1.2, 1, 0.88]);
  const sidebarX = useTransform(progress, [0, 0.48, 0.52, 1], [-36, 0, 0, -24]);
  const stackScale = useTransform(progress, [0, 0.48, 0.52, 1], [0.84, 1, 1, 1.08]);
  const stackY = useTransform(progress, [0, 0.48, 0.52, 1], [-28, 0, 0, 24]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scale: watermarkScale }}
        className="absolute right-0 bottom-0 pointer-events-none opacity-[0.025] leading-none select-none will-change-transform"
      >
        <span className="text-[min(90vh,50vw)] font-black tracking-[-0.1em] text-yellow-400">
          C
        </span>
      </motion.div>

      <motion.div
        style={{ x: sidebarX }}
        className="flex flex-col justify-center gap-[3vh] px-[5vw] w-[32vw] flex-shrink-0 z-10 border-r border-yellow-400/10 will-change-transform"
      >
        <CertificatesSidebar />
      </motion.div>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50vw] h-[50vw] rounded-full bg-yellow-400/5 blur-[80px]" />
        </div>

        <motion.div
          style={{
            scale: stackScale,
            y: stackY,
            width: "min(58vh, 38vw)",
            height: "min(44vh, 29vw)",
          }}
          className="relative will-change-transform"
        >
          <CertificatesCardStack />
        </motion.div>
      </div>
    </>
  );
}

function CertificatesStaticView() {
  return (
    <>
      <div className="absolute right-0 bottom-0 pointer-events-none opacity-[0.025] leading-none select-none">
        <span className="text-[min(90vh,50vw)] font-black tracking-[-0.1em] text-yellow-400">
          C
        </span>
      </div>
      <div className="flex flex-col justify-center gap-[3vh] px-[5vw] w-[32vw] flex-shrink-0 z-10 border-r border-yellow-400/10">
        <CertificatesSidebar />
      </div>
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[50vw] h-[50vw] rounded-full bg-yellow-400/5 blur-[80px]" />
        </div>
        <div
          className="relative"
          style={{ width: "min(58vh, 38vw)", height: "min(44vh, 29vw)" }}
        >
          <CertificatesCardStack />
        </div>
      </div>
    </>
  );
}

function CertificatesSidebar() {
  return (
    <>
      <div className="flex items-center gap-3">
        <div className="h-[2px] w-8 bg-yellow-400" />
        <span className="text-yellow-400/50 font-mono text-xs uppercase tracking-[0.25em]">
          Verified Skills
        </span>
      </div>

      <div className="flex items-end leading-[0.8]">
        <h1 className="text-[min(22vh,10vw)] font-black tracking-[-0.08em] text-yellow-400">
          C
        </h1>
        <span className="text-[min(6vh,3.2vw)] font-bold ml-[0.8vw] mb-[1.5vh] text-yellow-400">
          ertificates
        </span>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {CERT_DATA.map((cert, i) => (
          <div key={i} className="flex items-start gap-3 group">
            <span className="text-yellow-400/40 font-mono text-xs mt-1 w-5 flex-shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: cert.color, color: cert.color }}
                />
                <span className="text-white font-black text-[min(2vh,1.1vw)] uppercase tracking-tight group-hover:text-yellow-400 transition-colors">
                  {cert.title}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-white/40 font-mono text-[min(1.3vh,0.75vw)] uppercase tracking-widest">
                  {cert.issuer}
                </span>
                <span className="text-yellow-400/30 text-[10px]">•</span>
                <span className="text-yellow-400/50 font-mono text-[min(1.2vh,0.7vw)]">
                  {cert.year}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400/60" />
        </span>
        <span className="text-yellow-400/40 font-mono text-xs uppercase tracking-widest">
          More coming soon
        </span>
      </div>
    </>
  );
}

function CertificatesCardStack() {
  return (
    <CardSwap
      width="min(58vh, 38vw)"
      height="min(44vh, 29vw)"
      cardDistance={44}
      verticalDistance={48}
      delay={3600}
      pauseOnHover={false}
      skewAmount={4}
      easing="elastic"
      containerClassName="absolute bottom-0 right-0 translate-x-[8%] translate-y-[12%] overflow-visible"
    >
      {CERT_DATA.map((cert, i) => (
        <Card
          key={i}
          customClass="overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.9)] border-2 border-yellow-400/20"
        >
          <img
            src={cert.image}
            alt={cert.title}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-black via-black/70 to-transparent">
            <p className="text-yellow-400 font-black text-[min(2.2vh,1.4vw)] uppercase tracking-tight leading-none">
              {cert.title}
            </p>
            <p className="text-white/60 font-mono text-[min(1.4vh,0.85vw)] uppercase tracking-widest mt-1">
              {cert.issuer} • {cert.year}
            </p>
          </div>
        </Card>
      ))}
    </CardSwap>
  );
}

export default function CertificatesSection() {
  return (
    <StoryChapter
      id="certificates"
      ariaLabel="Certificates"
      variant="zoom-top-right"
      sheetBg="bg-black"
      stageBg="bg-black"
      seamBarBg="bg-yellow-400"
      className="flex select-none"
    >
      {({ progress }) => <CertificatesInner progress={progress} />}
    </StoryChapter>
  );
}

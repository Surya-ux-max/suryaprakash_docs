import { useEffect, useRef, useState } from "react";
import BioCard from "./BioCard";
import { BIO_TILES } from "./bioData";

/**
 * BioSection
 * Responsive Swiss Minimalism 2×2 poster grid section.
 * - Uses 100dvh when supported so mobile browser UI bars never clip tile 04.
 * - Observes the section wrapper scoped to <main> for reliable fade-in replay.
 * - Handles mouse hover only on true pointer devices so mobile taps never flicker.
 */
export default function BioSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = (e) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const scrollRoot = el.closest("main") || null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setActiveId(null);
        }
      },
      { root: scrollRoot, threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="bio"
      aria-label="Bio"
      className="h-screen supports-[height:100dvh]:h-[100dvh] w-full snap-start relative overflow-hidden bg-black"
    >
      <div
        className="w-full h-full grid grid-cols-1 grid-rows-4 sm:grid-cols-2 sm:grid-rows-2 gap-[2px] bg-black"
        onMouseLeave={() => {
          if (canHover) setActiveId(null);
        }}
      >
        {BIO_TILES.map((tile, index) => (
          <BioCard
            key={tile.id}
            tile={tile}
            index={index}
            isVisible={isVisible}
            isActive={activeId === tile.id}
            onPointerEnter={() => {
              if (canHover) setActiveId(tile.id);
            }}
            onTap={() => {
              if (!canHover) {
                setActiveId((prev) => (prev === tile.id ? null : tile.id));
              }
            }}
          />
        ))}
      </div>
    </section>
  );
}

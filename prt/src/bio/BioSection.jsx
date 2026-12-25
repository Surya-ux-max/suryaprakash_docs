import { useEffect, useRef, useState } from "react";
import BioCard from "./BioCard";
import { BIO_TILES } from "./bioData";

/**
 * BioSection
 * Swiss Minimalism 2×2 poster grid section.
 * Observes the unclipped section wrapper with IntersectionObserver so the
 * coordinated entrance always triggers reliably inside the snap-scrolling <main>
 * container and replays smoothly whenever you scroll back to Bio.
 */
export default function BioSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeId, setActiveId] = useState(null);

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
      { root: scrollRoot, threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="bio"
      aria-label="Bio"
      className="h-screen w-full snap-start relative overflow-hidden bg-black"
    >
      <div
        className="w-full h-full grid grid-cols-1 grid-rows-4 sm:grid-cols-2 sm:grid-rows-2 gap-[2px] bg-black"
        onMouseLeave={() => setActiveId(null)}
      >
        {BIO_TILES.map((tile, index) => (
          <BioCard
            key={tile.id}
            tile={tile}
            index={index}
            isVisible={isVisible}
            isActive={activeId === tile.id}
            isDimmed={activeId !== null && activeId !== tile.id}
            onActivate={() => setActiveId(tile.id)}
            onToggle={() => setActiveId((prev) => (prev === tile.id ? null : tile.id))}
          />
        ))}
      </div>
    </section>
  );
}

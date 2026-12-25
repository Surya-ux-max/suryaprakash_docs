import BioCard from "./BioCard";
import { BIO_TILES } from "./bioData";

/**
 * BioSection
 * Swiss Minimalism 2×2 poster grid section replacing the previous Bio layout.
 * Preserves the portfolio's signature Yellow & Black palette with zero gaps
 * and razor-sharp grid divisions spanning the full viewport.
 */
export default function BioSection() {
  return (
    <section
      id="bio"
      aria-label="Bio"
      className="h-screen w-full snap-start relative overflow-hidden bg-black"
    >
      <div className="w-full h-full grid grid-cols-1 grid-rows-4 sm:grid-cols-2 sm:grid-rows-2 gap-[2px] bg-black">
        {BIO_TILES.map((tile, index) => (
          <BioCard key={tile.id} tile={tile} index={index} />
        ))}
      </div>
    </section>
  );
}

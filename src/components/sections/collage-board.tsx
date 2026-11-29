import Image from "next/image";
import { ASPECTS, LAYOUTS, STRINGS } from "./collage-layout";

const ALTS = [
  "holding certificates with friends",
  "with friends overlooking a city at dusk",
  "with a friend in Yosemite",
  "at graduation with friends",
  "with friends holding snacks",
  "as a child in sunglasses",
  "with friends in a sunlit hall",
  "with a dog outside her high school",
  "hugging a friend at sunset",
  "with a friend at home",
  "with friends on a hill at dusk",
  "with a friend in a grand hall",
  "at a concert with a friend",
  "at dinner",
  "at graduation with family",
  "at a formal with friends",
  "with a friend in a lobby",
  "with a friend at a formal under balloons",
];

// Scenery prints mixed in among the people.
const SCENERY = [
  "Birds crossing a blue sky over misty mountains",
  "Hazy blue mountains under a bright sky",
  "Flooded rice terraces reflecting the sky",
  "A river and bridge under a pink dusk sky",
  "Sun rays falling on islands in a calm sea",
  "A city skyline reflected in a river at night",
];

// File numbers in /public/collage, in the same order as ALTS followed by SCENERY. Numbers are never reused,
// so a cached copy of a removed photo can't show up in place of a new one.
const FILES = [
  3, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 24, 26, 27, 33,
  29, 28, 31, 32,
];

export const PHOTOS = [...ALTS.map((alt) => `Veronica ${alt}`), ...SCENERY].map(
  (alt, i) => ({
    src: `/collage/photo-${String(FILES[i]).padStart(2, "0")}.jpg`,
    alt,
    aspect: ASPECTS[i],
  })
);

// Small deterministic pseudo-random numbers in [0, 1) for sway timing.
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

// A little wooden clothes peg that clips a print onto its string.
function Peg() {
  return (
    <span
      aria-hidden="true"
      className="top-0 left-1/2 z-10 absolute rounded-[1.5px] w-[clamp(4px,0.5vw,6px)] h-[clamp(11px,1.4vw,17px)] -translate-x-1/2 -translate-y-[45%]"
      style={{
        background:
          "linear-gradient(90deg, #b88a55 0 42%, #6e4f2c 42% 58%, #c99a62 58% 100%)",
        boxShadow: "1px 2px 3px rgba(0,0,0,0.5)",
        opacity: 0.7,
      }}
    />
  );
}

// Thin strings sagging across the wall, behind the prints.
function Strings({ paths }: { paths: readonly string[] }) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 overflow-visible size-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {paths.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="#cbb9ff"
          strokeOpacity={0.55}
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

// A wall of prints, each clipped onto a string with a wooden peg. Both
// layouts are rendered and CSS shows the one that fits, so the wall is right from the
// first paint with nothing to animate in.
export function CollageBoard() {
  return (
    <>
      <Wall layout="narrow" className="sm:hidden aspect-[0.48]" />
      <Wall layout="wide" className="max-sm:hidden aspect-[1.5]" />
    </>
  );
}

function Wall({
  layout,
  className,
}: {
  layout: "wide" | "narrow";
  className: string;
}) {
  return (
    <div className={`isolate relative w-full select-none ${className}`}>
      <Strings paths={STRINGS[layout]} />

      {PHOTOS.map((photo, i) => {
        const spot = LAYOUTS[layout][i];

        return (
          <div
            key={photo.src}
            className="absolute"
            style={{
              left: `${spot.left}%`,
              top: `${spot.top}%`,
              width: `${spot.width}%`,
              zIndex: spot.z,
              rotate: `${spot.rotate}deg`,
              // A print turns about its peg, so its top stays on the string.
              transformOrigin: "50% 0%",
            }}
          >
            {/* Prints sway a little on their pegs. */}
            <div
              className="print-sway"
              style={{
                animationDuration: `${(4.5 + rand(i + 3) * 3).toFixed(2)}s`,
                animationDelay: `${(-rand(i + 17) * 6).toFixed(2)}s`,
              }}
            >
              {/* Dimmed so the wall sits back behind the greeting; a print lights up under the cursor. */}
              <div className="bg-[#f6f3ea] shadow-[0_6px_16px_rgba(0,0,0,0.55)] p-[4.5%] brightness-[0.55] hover:brightness-100 transition-[filter] duration-300">
                <div
                  className="relative w-full overflow-hidden"
                  style={{ aspectRatio: photo.aspect }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={layout === "narrow" ? "30vw" : "200px"}
                    className="object-cover"
                    draggable={false}
                  />
                </div>
              </div>
              <Peg />
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { HOUSE, SCENE, SKETCH_VIEWBOX } from "./heroSketch.data";

type Layer = { main: string; light: string; hatch: string };

function Strokes({ layer }: { layer: Layer }) {
  return (
    <>
      <path d={layer.light} strokeWidth={0.9} opacity={0.45} vectorEffect="non-scaling-stroke" />
      <path d={layer.hatch} strokeWidth={0.8} opacity={0.6} vectorEffect="non-scaling-stroke" />
      <path d={layer.main} strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
    </>
  );
}

/**
 * Faint pencil-style line drawing behind the hero — a villa with a pool on the right,
 * a thatched sala and palms on the left, like a quick sketch in an architect's notebook.
 * Purely decorative.
 */
export function HeroSketch({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={SKETCH_VIEWBOX}
      preserveAspectRatio="xMidYMax meet"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Strokes layer={SCENE} />
      {/* the villa is drawn at full size, then moved into the free space on the right */}
      <g transform="translate(778 224) scale(0.6)">
        <Strokes layer={HOUSE} />
      </g>
    </svg>
  );
}

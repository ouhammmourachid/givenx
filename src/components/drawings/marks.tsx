import type { CSSProperties } from "react";
import { color, matrix, Place, Rect, tones, type Move } from "./shapes";

export function Tick() {
  return (
    <svg className="tick" viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      <circle cx="12" cy="12" r="12" fill={color.green} />
      <path d="m7.2 12.3 3.2 3.2 6.4-6.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const looseMoves: Move[] = [
  [-2, -2, -14],
  [3, 2, 12],
  [-3, 1, -10],
  [2, -3, 15],
  [-2, 2, -12],
];

/** A card out of its place. It goes back when its line is pointed at. */
export function LooseCard({ index }: { index: number }) {
  const tone = tones[index % 5];
  const move = looseMoves[index % 5];
  const [dx, dy, angle] = move;
  return (
    <svg className="loose-card" viewBox="0 0 48 48" aria-hidden>
      <Place box={[6, 11, 36, 27]} r={7} />
      <g
        className="loose-card-piece"
        transform={matrix(move, [24, 24])}
        style={{ "--t": `translate(${dx}px,${dy}px) rotate(${angle}deg)` } as CSSProperties}
      >
        <Rect box={[6, 11, 36, 27]} r={7} fill={tone.fill} stroke={tone.edge ? "#9fbfe2" : tone.fill} strokeWidth={1.6} />
        <Rect box={[12, 17, 14, 4]} r={2} fill={tone.sign} />
        <Rect box={[12, 25, 24, 7]} r={2.5} fill={tone.sign} opacity={0.3} />
      </g>
    </svg>
  );
}

/** The arrow between two cards of a line: along the line, or down the page. */
export function Join({ down = false }: { down?: boolean }) {
  return (
    <svg
      className={down ? "join join-down" : "join"}
      viewBox="0 0 28 14"
      width="28"
      height="14"
      fill="none"
      stroke={color.arrow}
      strokeWidth="2"
      aria-hidden
    >
      <path d="M2 7h20" strokeDasharray="5 4" />
      <path d="M19 2.5 25 7l-6 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

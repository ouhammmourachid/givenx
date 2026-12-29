import { Fragment, type ReactNode } from "react";
import type { SolutionSlug } from "@/content/site";
import { Arrow, Bar, color, Moved, Place, Rect, startsAt, tint, tones, type Box, type Move, type Point } from "./shapes";

/** One card of a sign, with what is drawn on it. An arrow has no place of its own. */
type Part = { box: Box; r: number; tone: number; mark?: ReactNode } | { arrow: Point[] };

const dark = "#1f3f7a";

/** The sign of each solution, built from the same cards as the rest of the site. */
const signs: Record<SolutionSlug, Part[]> = {
  "business-systems": [
    { box: [5, 5, 110, 110], r: 24, tone: 4 },
    { box: [15, 15, 42, 42], r: 12, tone: 0, mark: <Bar x={23} y={24} width={18} /> },
    { box: [63, 15, 42, 42], r: 12, tone: 1, mark: <Bar x={71} y={24} width={18} /> },
    { box: [15, 63, 42, 42], r: 12, tone: 2, mark: <Bar x={23} y={72} width={18} /> },
    { box: [63, 63, 42, 42], r: 12, tone: 3, mark: <Bar x={71} y={72} width={18} fill={dark} /> },
  ],
  "industry-solutions": [
    { box: [8, 8, 48, 104], r: 15, tone: 0, mark: <Bar x={18} y={20} width={20} /> },
    { box: [64, 8, 48, 46], r: 15, tone: 3, mark: <Bar x={74} y={20} width={20} fill={dark} /> },
    { box: [64, 62, 48, 50], r: 25, tone: 1 },
  ],
  integration: [
    {
      box: [4, 10, 62, 46],
      r: 13,
      tone: 0,
      mark: (
        <>
          <Bar x={15} y={21} width={24} />
          <Bar x={15} y={34} width={38} opacity={0.35} />
        </>
      ),
    },
    {
      box: [54, 64, 62, 46],
      r: 13,
      tone: 1,
      mark: (
        <>
          <Bar x={65} y={75} width={24} />
          <Bar x={65} y={88} width={38} opacity={0.35} />
        </>
      ),
    },
    { arrow: [[70, 33], [94, 33], [94, 59]] },
    { arrow: [[50, 87], [26, 87], [26, 61]] },
  ],
  "ai-automation": [
    { arrow: [[14, 46], [14, 14], [106, 14], [106, 44]] },
    { arrow: [[106, 74], [106, 106], [14, 106], [14, 76]] },
    {
      box: [31, 31, 58, 58],
      r: 17,
      tone: 2,
      mark: <path d="M60 40c2.2 13 7 17.8 20 20-13 2.2-17.8 7-20 20-2.2-13-7-17.8-20-20 13-2.2 17.8-7 20-20z" fill="#fff" />,
    },
  ],
  "data-bi": [
    { box: [8, 42, 30, 70], r: 10, tone: 3, mark: <Bar x={15} y={52} width={16} fill={dark} /> },
    { box: [45, 10, 30, 102], r: 10, tone: 0, mark: <Bar x={52} y={20} width={16} /> },
    { box: [82, 28, 30, 84], r: 10, tone: 1, mark: <Bar x={89} y={38} width={16} /> },
  ],
  "cloud-security": [
    { box: [22, 8, 76, 60], r: 15, tone: 3 },
    {
      box: [8, 30, 104, 82],
      r: 20,
      tone: 0,
      mark: (
        <>
          <path d="M50 68v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#fff" strokeWidth={5} />
          <Rect box={[43, 66, 34, 27]} r={7} fill="#fff" />
        </>
      ),
    },
  ],
  "managed-services": [
    { box: [26, 6, 68, 50], r: 13, tone: 3 },
    { box: [16, 20, 88, 60], r: 15, tone: 2 },
    {
      box: [6, 36, 108, 76],
      r: 20,
      tone: 1,
      mark: <path d="m42 74 13 13 24-27" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />,
    },
  ],
};

/** Where loose cards lie. */
export const scattered: Move[] = [
  [-30, -18, -16],
  [26, -26, 19],
  [16, 26, -13],
  [-28, 22, 14],
  [32, 6, -20],
  [-8, 34, 12],
  [6, -36, -15],
];

/** `whole` stands still, `assembles` comes together when it is seen, `loose` lies beside its empty places. */
export default function Glyph({
  solution,
  mode = "whole",
  className = "",
}: {
  solution: SolutionSlug;
  mode?: "whole" | "assembles" | "loose";
  className?: string;
}) {
  const parts = signs[solution];
  const cards = parts.filter((part) => "box" in part);
  const loose = mode === "loose";

  return (
    <svg className={`glyph ${className}`.trim()} viewBox={loose ? "-44 -40 208 200" : "0 0 120 120"} aria-hidden>
      {loose && cards.map(({ box, r }) => <Place key={box.join()} box={box} r={r} stroke="#9db4cf" />)}
      {parts.map((part, i) => {
        if ("arrow" in part) return loose ? null : <Arrow key={i} className="piece-arrow" points={part.arrow} size={1.25} />;
        const [x, y, w, h] = part.box;
        const center: Point = [x + w / 2, y + h / 2];
        const place = cards.indexOf(part);
        const [dx, dy, angle] = scattered[(place + (cards.length < 3 ? 1 : 0)) % 7];
        const card = (
          <>
            <Rect box={part.box} r={part.r} {...tint(tones[part.tone])} />
            {part.mark}
          </>
        );
        if (loose) {
          return (
            <Moved key={i} by={[dx * 1.15, dy * 1.15, angle * 1.2]} around={center}>
              {card}
            </Moved>
          );
        }
        if (mode === "whole") return <Fragment key={i}>{card}</Fragment>;
        return (
          <g key={i} className="piece" style={{ ...startsAt([dx, dy, angle], center), transitionDelay: `${((place + 1) * 0.07).toFixed(2)}s` }}>
            {card}
          </g>
        );
      })}
    </svg>
  );
}

/** A few cards standing for "another sector": three empty places and one new card. */
export function OtherSector() {
  return (
    <svg viewBox="0 0 160 115" aria-hidden>
      <Place box={[40, 26, 34, 26]} r={7} stroke="#8fb3e6" />
      <Place box={[86, 26, 34, 26]} r={7} stroke="#8fb3e6" />
      <Place box={[40, 63, 34, 26]} r={7} stroke="#8fb3e6" />
      <Rect box={[86, 63, 34, 26]} r={7} fill={color.blue} />
      <path d="M97 76h12M103 70v12" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
}

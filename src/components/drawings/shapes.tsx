import type { CSSProperties, ReactNode } from "react";

/**
 * The building blocks of every drawing: rounded cards, empty places and dashed arrows.
 * Cards lie loose where a problem is described, and stand in line, joined by arrows, where the work is explained.
 */

export const color = {
  blue: "#2360e8",
  green: "#0f8573",
  violet: "#241b57",
  pale: "#dcebfb",
  white: "#ffffff",
  turquoise: "#14b4cd",
  navy: "#0d1630",
  arrow: "#5d86de",
  place: "#c3d3e6",
};

export type Tone = { fill: string; text: string; sign: string; inner: string; edge?: string };

/** Five kinds of card: blue, green, violet, pale blue and white. */
export const tones: Tone[] = [
  { fill: color.blue, text: color.white, sign: color.white, inner: "rgba(255,255,255,.14)" },
  { fill: color.green, text: color.white, sign: color.white, inner: "rgba(255,255,255,.16)" },
  { fill: color.violet, text: color.white, sign: color.white, inner: "rgba(255,255,255,.12)" },
  { fill: color.pale, text: color.navy, sign: "#1f3f7a", inner: color.white, edge: "#b5d2f0" },
  { fill: color.white, text: color.navy, sign: "#1f3f7a", inner: "#eaf1f9", edge: "#cbd9e8" },
];

export type Point = [x: number, y: number];
/** Sideways, down, and degrees: how far a card lies from its place. */
export type Move = [dx: number, dy: number, angle: number];
export type Box = [x: number, y: number, width: number, height: number];

export const round = (n: number) => +n.toFixed(1);

type RectProps = { box: Box; r: number; fill: string; stroke?: string; strokeWidth?: number; strokeDasharray?: string; opacity?: number };

export function Rect({ box: [x, y, width, height], r, ...paint }: RectProps) {
  return <rect x={round(x)} y={round(y)} width={round(width)} height={round(height)} rx={round(r)} {...paint} />;
}

/** The dashed outline a card belongs in. */
export function Place({ box, r, stroke = color.place }: { box: Box; r: number; stroke?: string }) {
  return <Rect box={box} r={r} fill="none" stroke={stroke} strokeWidth={1.6} strokeDasharray="4 4" />;
}

export const tint = (tone: Tone) => ({ fill: tone.fill, stroke: tone.edge ?? tone.fill, strokeWidth: 1.6 });

/** A short line, like a word on a card. */
export function Bar({ x, y, width, fill = color.white, opacity = 0.95 }: { x: number; y: number; width: number; fill?: string; opacity?: number }) {
  return <Rect box={[x, y, width, 6]} r={3} fill={fill} opacity={opacity} />;
}

/** The soft shadow under a card. */
export function Shadow({ box, r, opacity = 0.06 }: { box: Box; r: number; opacity?: number }) {
  return <Rect box={box} r={r} fill={color.navy} opacity={opacity} />;
}

/** Moves and turns round a point, written as one matrix so that every browser draws it the same way. */
export function matrix([dx, dy, angle]: Move, [cx, cy]: Point) {
  const turn = (angle * Math.PI) / 180;
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const f = (n: number) => n.toFixed(4);
  return `matrix(${f(c)} ${f(s)} ${f(-s)} ${f(c)} ${round(cx - c * cx + s * cy + dx)} ${round(cy - s * cx - c * cy + dy)})`;
}

/** Where a card starts before it moves to its place. The stylesheet reads `--t`. */
export const startsAt = ([dx, dy, angle]: Move, [cx, cy]: Point): CSSProperties =>
  ({ "--t": `translate(${round(dx)}px,${round(dy)}px) rotate(${angle}deg)`, transformOrigin: `${round(cx)}px ${round(cy)}px` }) as CSSProperties;

export function Moved({ by, around, children }: { by: Move; around: Point; children: ReactNode }) {
  return <g transform={matrix(by, around)}>{children}</g>;
}

/** Turns a part of a drawing round again, when the whole drawing is mirrored for Arabic. */
export function Mirrored({ x, width, children }: { x: number; width: number; children: ReactNode }) {
  return <g transform={`matrix(-1 0 0 1 ${round(2 * x + width)} 0)`}>{children}</g>;
}

/** A path through points, with round corners. */
function roundedPath(points: Point[], radius: number) {
  const towards = (a: Point, b: Point): Point => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const k = Math.min(radius, length / 2) / length;
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  };
  const at = ([x, y]: Point) => `${round(x)} ${round(y)}`;
  return points.reduce((path, point, i) => {
    if (i === 0) return `M${at(point)}`;
    if (i === points.length - 1) return `${path}L${at(point)}`;
    return `${path}L${at(towards(point, points[i - 1]))}Q${at(point)} ${at(towards(point, points[i + 1]))}`;
  }, "");
}

/** The two strokes of an arrow head, turned the way the last stretch points. */
function headPath(points: Point[], size: number) {
  const [x, y] = points[points.length - 1];
  const [a, b] = points[points.length - 2];
  const length = Math.hypot(x - a, y - b);
  const ux = (x - a) / length;
  const uy = (y - b) / length;
  const wing = (side: number) => `${round(x - ux * 7 * size - uy * 5 * size * side)} ${round(y - uy * 7 * size + ux * 5 * size * side)}`;
  return `M${wing(1)}L${round(x)} ${round(y)}L${wing(-1)}`;
}

/** A dashed arrow through a list of points. */
export function Arrow({
  points,
  className,
  style,
  size = 1,
  stroke = color.arrow,
}: {
  points: Point[];
  className?: string;
  style?: CSSProperties;
  size?: number;
  stroke?: string;
}) {
  return (
    <g className={className} style={style} fill="none" stroke={stroke} strokeWidth={2 * size}>
      <path className="dash" d={roundedPath(points, 12 * size)} strokeDasharray={`${6 * size} ${6 * size}`} />
      <path d={headPath(points, size)} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** What a card is about, never a result: sales, stock, finance, customers, teams, data, AI, cloud. */
const signs: ReactNode[] = [
  <>
    <path d="M5 8h14l-1.2 12H6.2z" />
    <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
  </>,
  <>
    <path d="M12 4 4 8l8 4 8-4z" />
    <path d="m4 12 8 4 8-4" />
    <path d="m4 16 8 4 8-4" />
  </>,
  <>
    <path d="M4 7h16v11H4z" />
    <path d="M4 11h16" />
    <path d="M7.5 15h3" />
  </>,
  <>
    <path d="M4 5h16v11h-9l-4 4v-4H4z" />
    <path d="M8 9.2h8M8 12.2h5" />
  </>,
  <>
    <circle cx="9" cy="9" r="3" />
    <path d="M3.5 19c0-3.2 2.4-5 5.5-5s5.5 1.8 5.5 5" />
    <path d="M15.5 6.3a3 3 0 0 1 0 5.4" />
    <path d="M17.5 14.5c1.9.8 3 2.3 3 4.5" />
  </>,
  <path key="data" d="M5 19V10h3.5v9zM10.3 19V5h3.5v14zM15.6 19v-6.5h3.5V19z" />,
  <path key="ai" d="M12 4c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8z" />,
  <path key="cloud" d="M7.5 18.5a4 4 0 0 1-.4-8 5.2 5.2 0 0 1 10-1.2 4.6 4.6 0 0 1-.6 9.2z" />,
];

export function Sign({ index, x, y, size, stroke }: { index: number; x: number; y: number; size: number; stroke: string }) {
  return (
    <g
      transform={`translate(${round(x)} ${round(y)}) scale(${(size / 24).toFixed(3)})`}
      fill="none"
      stroke={stroke}
      strokeWidth={1.9}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {signs[index]}
    </g>
  );
}

import type { ReactNode } from "react";
import { color, Mirrored, Moved, Place, Rect, startsAt, tint, tones, type Box, type Move, type Point } from "./shapes";

const width = 74;
const height = 52;
const centers: Point[] = [
  [60, 46],
  [140, 46],
  [60, 112],
  [140, 112],
];
const boxAt = (at: number): Box => [centers[at][0] - width / 2, centers[at][1] - height / 2, width, height];
const lineAt = (at: number): Box => [boxAt(at)[0] + 10, boxAt(at)[1] + 10, 26, 6];

const Outline = ({ at }: { at: number }) => <Place box={boxAt(at)} r={10} stroke="#8fa6c2" />;

const Blank = ({ at }: { at: number }) => (
  <>
    <Rect box={boxAt(at)} r={10} fill="#e6eef7" stroke="#c6d5e6" strokeWidth={1.6} />
    <Rect box={lineAt(at)} r={3} fill="#b4c6db" />
  </>
);

function Card({ at, tone }: { at: number; tone: number }) {
  const { sign } = tones[tone];
  return (
    <>
      <Rect box={boxAt(at)} r={10} {...tint(tones[tone])} />
      <Rect box={lineAt(at)} r={3} fill={sign} opacity={0.95} />
      <Rect box={[boxAt(at)[0] + 10, centers[at][1] + 2, width - 20, 14]} r={4} fill={sign} opacity={0.22} />
    </>
  );
}

/** The one card of each drawing that arrives when it is seen. */
const Arriving = ({ at, from, delay, children }: { at: number; from: Move; delay: number; children: ReactNode }) => (
  <g className="piece" style={{ ...startsAt(from, centers[at]), transitionDelay: `${delay}s` }}>
    {children}
  </g>
);

const Turned = ({ at, by }: { at: number; by: Move }) => (
  <Moved by={by} around={centers[at]}>
    <Blank at={at} />
  </Moved>
);

const Line = ({ d }: { d: string }) => <path d={d} stroke={color.arrow} strokeWidth={2.4} fill="none" />;

const check = (
  <path d="m94 79.3 4.3 4.3 8-8.6" fill="none" stroke={color.navy} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
);

/** Six states of one small picture: scattered, sorted, drawn, joined, filled, extended. */
const drawings: ((rtl: boolean) => ReactNode)[] = [
  () => (
    <>
      <Turned at={0} by={[-6, 6, -15]} />
      <Turned at={1} by={[8, -6, 19]} />
      <Turned at={2} by={[4, 10, 12]} />
      <Turned at={3} by={[2, 0, -22]} />
    </>
  ),
  () => (
    <>
      <Turned at={0} by={[0, 0, -4]} />
      <Turned at={1} by={[0, 0, 4]} />
      <Turned at={2} by={[0, 0, 3]} />
      <Arriving at={3} from={[12, 10, 22]} delay={0.2}>
        <Moved by={[0, 0, -5]} around={centers[3]}>
          <Card at={3} tone={0} />
        </Moved>
      </Arriving>
    </>
  ),
  () => (
    <>
      {[0, 1, 2, 3].map((at) => (
        <Outline key={at} at={at} />
      ))}
      <Arriving at={0} from={[20, 22, 40]} delay={0.25}>
        <Rect box={[33, 30, 30, 8]} r={4} fill={color.blue} />
      </Arriving>
    </>
  ),
  () => (
    <>
      <Outline at={1} />
      <Outline at={2} />
      <Line d="M97 46H140V112H103" />
      <Card at={0} tone={0} />
      <Arriving at={3} from={[14, 20, 18]} delay={0.35}>
        <Card at={3} tone={1} />
      </Arriving>
    </>
  ),
  () => (
    <>
      <Line d="M60 46H140V112H60Z" />
      <Card at={0} tone={0} />
      <Card at={1} tone={1} />
      <Card at={2} tone={3} />
      <Arriving at={3} from={[14, 22, -18]} delay={0.45}>
        <Card at={3} tone={2} />
      </Arriving>
    </>
  ),
  (rtl) => (
    <>
      <Line d="M60 46H140V112H60ZM60 46L140 112" />
      <Card at={0} tone={0} />
      <Arriving at={1} from={[18, -14, 22]} delay={0.5}>
        <Card at={1} tone={1} />
      </Arriving>
      <Card at={2} tone={2} />
      <Card at={3} tone={3} />
      <circle cx="100" cy="79" r="14" fill={color.turquoise} stroke="#fff" strokeWidth={3} />
      {rtl ? (
        <Mirrored x={100} width={0}>
          {check}
        </Mirrored>
      ) : (
        check
      )}
    </>
  ),
];

export default function StepDrawing({ step, rtl }: { step: number; rtl: boolean }) {
  return (
    <svg className="step-drawing" viewBox="0 0 200 158" aria-hidden>
      {drawings[step](rtl)}
    </svg>
  );
}

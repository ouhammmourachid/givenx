import { Arrow, color, Rect, type Box, type Point } from "./shapes";

const boxes: Box[] = [
  [70, 40, 190, 120],
  [330, -30, 190, 120],
  [330, 170, 190, 120],
  [590, 90, 190, 120],
  [70, 250, 190, 120],
  [590, 300, 190, 120],
];
const arrows: Point[][] = [
  [[260, 100], [295, 100], [295, 30], [326, 30]],
  [[425, 90], [425, 166]],
  [[520, 230], [555, 230], [555, 150], [586, 150]],
  [[260, 310], [425, 310], [425, 294]],
  [[685, 210], [685, 296]],
];

/** Outlines of joined cards, behind the last call to act only. */
export default function ClosingPattern() {
  return (
    <svg className="closing-pattern" viewBox="0 0 792 400" preserveAspectRatio="xMaxYMid slice" aria-hidden>
      {boxes.map((box) => (
        <Rect key={box.join()} box={box} r={24} fill="none" stroke="#fff" strokeWidth={1.6} />
      ))}
      {arrows.map((points, i) => (
        <Arrow key={i} points={points} stroke={color.white} />
      ))}
    </svg>
  );
}

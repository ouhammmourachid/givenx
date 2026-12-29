import Assembles from "../Assembles";
import { scattered } from "./Glyph";
import { Arrow, color, Rect, round, Shadow, Sign, startsAt, tint, tones, type Point } from "./shapes";

const width = 430;
const card = { width: 126, height: 78 };
const columns = [2, 152, 302];
const rows = [4, 306];
const cardTones = [3, 1, 2, 4, 2, 1];
const cardSigns = [0, 1, 2, 5, 6, 7];

type Words = { center: string[]; items: string[]; alt: string };

/** One connection in the middle, and six activities joined to it. */
export default function Connection({ words, rtl, still = false }: { words: Words; rtl: boolean; still?: boolean }) {
  const across = (x: number, w = 0) => (rtl ? width - x - w : x);

  const drawing = words.items.map((name, i) => {
    const row = i < 3 ? 0 : 1;
    const column = i % 3;
    const tone = tones[cardTones[i]];
    const x = across(columns[column], card.width);
    const y = rows[row];
    const center: Point = [x + card.width / 2, y + card.height / 2];
    const start: Point = [across(columns[column] + card.width / 2), row ? rows[1] - 3 : rows[0] + card.height + 3];
    const points: Point[] =
      column === 1
        ? [start, [start[0], row ? 252 : 138]]
        : [start, [start[0], row ? 214 : 176], [across(column === 0 ? 111 : 319), row ? 214 : 176]];
    return {
      arrow: <Arrow key={name} className="piece-arrow" points={points} />,
      card: (
        <g key={name} className="piece" style={{ ...startsAt(scattered[i], center), transitionDelay: `${(i * 0.07).toFixed(2)}s` }}>
          <Shadow box={[x + 3, y + 7, card.width - 6, card.height - 2]} r={16} />
          <Rect box={[x, y, card.width, card.height]} r={16} {...tint(tone)} />
          <Sign index={cardSigns[i]} x={center[0] - 12} y={y + 13} size={24} stroke={tone.sign} />
          <text x={round(center[0])} y={y + 60} fontSize={16} fill={tone.text}>
            {name}
          </text>
        </g>
      ),
    };
  });

  const svg = {
    viewBox: `0 0 ${width} 394`,
    role: "img",
    "aria-label": words.alt,
    children: (
      <>
        {drawing.map((item) => item.arrow)}
        <Shadow box={[118, 151, 194, 94]} r={22} opacity={0.08} />
        <Rect box={[115, 142, 200, 106]} r={24} fill={color.blue} />
        {words.center.map((line, i) => (
          <text key={line} className="connection-center" x="215" y={189 + i * 28} fontSize={22} fill="#fff">
            {line}
          </text>
        ))}
        {drawing.map((item) => item.card)}
      </>
    ),
  };
  return still ? <svg className="connection" {...svg} /> : <Assembles as="svg" className="connection" {...svg} />;
}

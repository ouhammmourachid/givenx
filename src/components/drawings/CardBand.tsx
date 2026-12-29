import { scattered } from "./Glyph";
import { Arrow, Bar, Rect, Shadow, startsAt, tint, tones } from "./shapes";

/** One long line of joined cards, for the about page. */
export default function CardBand() {
  const cards = [0, 3, 1, 4, 2, 3, 0, 4].map((tone, i) => ({ tone: tones[tone], x: 28 + i * 240, y: i % 2 ? 88 : 32, i }));
  return (
    <svg className="card-band-drawing" viewBox="0 0 1920 250" preserveAspectRatio="xMidYMid slice">
      {cards.slice(0, 7).map(({ x }) => (
        <Arrow key={x} className="piece-arrow" points={[[x + 186, 120], [x + 236, 120]]} />
      ))}
      {cards.map(({ tone, x, y, i }) => (
        <g key={x} className="piece" style={{ ...startsAt(scattered[i % 7], [x + 92, y + 64]), transitionDelay: `${(i * 0.06).toFixed(2)}s` }}>
          <Shadow box={[x + 3, y + 9, 178, 126]} r={20} />
          <Rect box={[x, y, 184, 128]} r={20} {...tint(tone)} />
          <Bar x={x + 20} y={y + 24} width={58} fill={tone.sign} />
          <Rect box={[x + 134, y + 18, 30, 30]} r={9} fill={tone.inner} />
          <Rect box={[x + 20, y + 68, 144, 40]} r={11} fill={tone.inner} />
          <Bar x={x + 34} y={y + 79} width={70} fill={tone.sign} opacity={0.85} />
          <Bar x={x + 34} y={y + 92} width={104} fill={tone.sign} opacity={0.35} />
        </g>
      ))}
    </svg>
  );
}

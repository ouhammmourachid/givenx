import type { CSSProperties, ReactNode } from "react";
import { Arrow, color, matrix, Mirrored, Rect, round, Shadow, Sign, startsAt, tones, type Box, type Move, type Point, type Tone } from "./shapes";

/** Sizes inside a card. With `stacked`, the name goes under the sign. */
type CardSize = { radius: number; pad: number; sign: number; font: number; inner: number; stacked?: boolean };
type HeroCard = { box: Box; off: Move; size?: CardSize };
type Chip = { at: Point; fill: string; off: Move };
type Layout = { width: number; height: number; className: string; size: CardSize; cards: HeroCard[]; arrows: Point[][]; chips?: Chip[] };

const wide: Layout = {
  width: 640,
  height: 690,
  className: "is-wide",
  size: { radius: 20, pad: 20, sign: 40, font: 24, inner: 64 },
  cards: [
    { box: [40, 36, 270, 196], off: [-34, 12, -7] },
    { box: [340, 96, 270, 158], off: [26, -46, 8] },
    { box: [340, 284, 270, 176], off: [34, 10, -6] },
    { box: [40, 322, 270, 176], off: [-26, 40, 6] },
    { box: [340, 490, 270, 150], off: [10, 38, -9] },
  ],
  arrows: [
    [[310, 66], [475, 66], [475, 92]],
    [[128, 232], [128, 318]],
    [[475, 254], [475, 280]],
    [[310, 420], [336, 420]],
    [[175, 498], [175, 565], [336, 565]],
  ],
  chips: [
    { at: [400, 66], fill: color.turquoise, off: [70, -30, 18] },
    { at: [128, 276], fill: "#5b4be0", off: [-60, 6, -22] },
    { at: [252, 565], fill: color.green, off: [-90, 46, -14] },
  ],
};

/** On a tablet, one line of five. */
const medium: Layout = {
  width: 820,
  height: 252,
  className: "is-medium",
  size: { radius: 15, pad: 13, sign: 30, font: 17, inner: 42, stacked: true },
  cards: [
    { box: [3, 18, 136, 158], off: [-2, 30, -6] },
    { box: [172, 58, 136, 158], off: [-10, -34, 7] },
    { box: [341, 18, 136, 158], off: [14, 40, -8] },
    { box: [510, 58, 136, 158], off: [-8, -24, 6] },
    { box: [679, 18, 136, 158], off: [2, 34, -7] },
  ],
  arrows: [0, 1, 2, 3].map((i) => [[139 + i * 169, 117], [168 + i * 169, 117]]),
};

/** On a phone, three above and two below, so that the page stays short. */
const stacked: CardSize = { radius: 13, pad: 11, sign: 27, font: 15.5, inner: 30, stacked: true };
const small: Layout = {
  width: 390,
  height: 276,
  className: "is-small",
  size: { radius: 13, pad: 12, sign: 28, font: 17, inner: 34 },
  cards: [
    { box: [10, 8, 108, 120], size: stacked, off: [-4, 10, -6] },
    { box: [141, 8, 108, 120], size: stacked, off: [4, -3, 7] },
    { box: [272, 8, 108, 120], size: stacked, off: [6, 14, -7] },
    { box: [10, 156, 173, 104], off: [-3, 12, 5] },
    { box: [207, 156, 173, 104], off: [2, 8, -5] },
  ],
  arrows: [
    [[118, 70], [137, 70]],
    [[249, 70], [268, 70]],
    [[64, 128], [64, 152]],
    [[183, 208], [203, 208]],
    [[326, 128], [326, 152]],
  ],
};

/** The lower part of each card: plain shapes, with no numbers and no direction. */
function Inner({ index, box: [x, y, w, h], tone }: { index: number; box: Box; tone: Tone }) {
  const line = (key: string, box: Box, opacity: number) => <Rect key={key} box={box} r={box[3] / 2} fill={tone.sign} opacity={opacity} />;

  if (index === 0) {
    const points = [0.55, 0.25, 0.62, 0.3, 0.55].map((v, i): Point => [x + (i * w) / 4, y + v * h]);
    const step = w / 8;
    const path = points
      .map(([px, py], i) => {
        if (i === 0) return `M${round(px)} ${round(py)}`;
        const [ax, ay] = points[i - 1];
        return `C${round(ax + step)} ${round(ay)} ${round(px - step)} ${round(py)} ${round(px)} ${round(py)}`;
      })
      .join("");
    return (
      <>
        <path d={path} fill="none" stroke={tone.sign} strokeWidth={2.6} strokeLinecap="round" />
        {points.map(([cx, cy]) => (
          <circle key={cx} cx={round(cx)} cy={round(cy)} r={3.6} fill={tone.fill} stroke={tone.sign} strokeWidth={2} />
        ))}
      </>
    );
  }
  if (index === 1) {
    return [0.5, 0.7, 0.4].map((v, i) => {
      const top = y + i * h * 0.36;
      return [line(`${i}-track`, [x, top, w, h * 0.17], 0.28), line(`${i}-bar`, [x, top, w * v, h * 0.17], 1)];
    });
  }
  if (index === 2) {
    return [0, 1, 2, 3, 4, 5].map((i) => (
      <Rect
        key={i}
        box={[x + (i * w) / 6 + w * 0.03, y + h * (i % 2 ? 0.1 : 0.35), w / 6 - w * 0.06, h * (i % 2 ? 0.9 : 0.65)]}
        r={3}
        fill={tone.sign}
        opacity={i % 2 ? 0.9 : 0.45}
      />
    ));
  }
  if (index === 3) {
    return [
      line("first", [x, y + h * 0.08, w * 0.62, h * 0.2], 0.85),
      line("answer", [x + w * 0.3, y + h * 0.42, w * 0.7, h * 0.2], 0.35),
      line("last", [x, y + h * 0.76, w * 0.48, h * 0.2], 0.85),
    ];
  }
  return [color.blue, color.green, color.violet, color.turquoise].map((fill, i) => (
    <circle key={fill} cx={round(x + h * 0.5 + i * h * 0.72)} cy={round(y + h * 0.5)} r={round(h * 0.5)} fill={fill} stroke="#fff" strokeWidth={2.5} />
  ));
}

/** One named card. In Arabic the name starts on the right and the sign sits on the left. */
function NamedCard({ index, name, box: [x, y, w, h], size, rtl }: { index: number; name: string; box: Box; size: CardSize; rtl: boolean }) {
  const tone = tones[index];
  const { radius, pad, sign, font, inner, stacked } = size;
  const signX = rtl !== !!stacked ? x + pad : x + w - pad - sign;
  const textX = rtl ? x + w - pad : x + pad;
  const textY = stacked ? y + pad + sign + font * 1.32 : y + pad + sign * 0.5 + font * 0.35;
  const innerWidth = w - 2 * pad;
  const innerY = y + h - pad - inner;
  const lower =
    index < 4 ? (
      <Inner index={index} box={[x + pad + inner * 0.3, innerY + inner * 0.26, innerWidth - inner * 0.6, inner * 0.48]} tone={tone} />
    ) : (
      <Inner index={index} box={[x + pad, y + h - pad - inner * 0.72, innerWidth, inner * 0.72]} tone={tone} />
    );
  return (
    <>
      <Shadow box={[x + 3, y + 9, w - 6, h - 2]} r={radius} opacity={0.07} />
      <Rect box={[x, y, w, h]} r={radius} fill={tone.fill} stroke={tone.edge ?? "none"} strokeWidth={1.5} />
      <text x={round(textX)} y={round(textY)} fontSize={font} fill={tone.text}>
        {name}
      </text>
      <Rect box={[signX, y + pad, sign, sign]} r={sign * 0.28} fill={tone.inner} />
      <Sign index={index} x={signX + sign * 0.17} y={y + pad + sign * 0.17} size={sign * 0.66} stroke={tone.sign} />
      {index < 4 && <Rect box={[x + pad, innerY, innerWidth, inner]} r={radius * 0.55} fill={tone.inner} />}
      {rtl ? (
        <Mirrored x={x} width={w}>
          {lower}
        </Mirrored>
      ) : (
        lower
      )}
    </>
  );
}

/** A small label that travels between two cards. */
function ChipShape({ at: [x, y], fill }: { at: Point; fill: string }) {
  return (
    <>
      <Rect box={[x - 32, y - 10, 64, 20]} r={10} fill="#fff" stroke="#cbd9e8" strokeWidth={1.5} />
      <circle cx={round(x - 21)} cy={y} r={4.5} fill={fill} />
      <Rect box={[x - 11, y - 2.5, 33, 5]} r={2.5} fill="#cbd9e8" />
    </>
  );
}

function Field({ layout, names, alt, rtl }: { layout: Layout; names: string[]; alt: string; rtl: boolean }) {
  const { width, height, className, size, cards, arrows, chips = [] } = layout;
  const across = (x: number, w = 0) => (rtl ? width - x - w : x);
  const away = ([dx, dy, angle]: Move): Move => (rtl ? [-dx, dy, -angle] : [dx, dy, angle]);
  const loose = (key: string, shape: ReactNode, center: Point, off: Move, delay: number) => (
    <g
      key={key}
      className="card-piece"
      transform={matrix(off, center)}
      style={{ ...startsAt(off, center), "--d": `${delay.toFixed(2)}s` } as CSSProperties}
    >
      {shape}
    </g>
  );

  return (
    <svg className={`hero-cards ${className}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={alt}>
      {cards.map(({ box: [x, y, w, h] }) => (
        <Rect key={`${x} ${y}`} box={[across(x, w), y, w, h]} r={size.radius} fill="none" stroke="#d3e0ec" strokeWidth={1.6} />
      ))}
      {arrows.map((points, i) => (
        <Arrow
          key={i}
          className="hero-arrow"
          style={{ "--d": `${(0.7 + i * 0.09).toFixed(2)}s` } as CSSProperties}
          points={points.map(([x, y]) => [across(x), y])}
        />
      ))}
      {cards.map((card, i) => {
        const [x, y, w, h] = card.box;
        const left = across(x, w);
        const shape = <NamedCard index={i} name={names[i]} box={[left, y, w, h]} size={card.size ?? size} rtl={rtl} />;
        return loose(names[i], shape, [left + w / 2, y + h / 2], away(card.off), i * 0.07);
      })}
      {chips.map((chip, i) => {
        const at: Point = [across(chip.at[0]), chip.at[1]];
        const shape = <ChipShape at={at} fill={chip.fill} />;
        const turned = rtl ? (
          <Mirrored x={at[0]} width={0}>
            {shape}
          </Mirrored>
        ) : (
          shape
        );
        return loose(`chip-${i}`, turned, at, away(chip.off), 0.12 + i * 0.05);
      })}
    </svg>
  );
}

/** The opening picture: five named cards line up, then the arrows appear. The stylesheet shows one of the three sizes. */
export default function HeroCards(props: { names: string[]; alt: string; rtl: boolean }) {
  return [wide, medium, small].map((layout) => <Field key={layout.className} layout={layout} {...props} />);
}

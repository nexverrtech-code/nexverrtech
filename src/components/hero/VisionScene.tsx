import type { CSSProperties } from 'react';

/** Final geometry of each interface block, and where it drifts as an idea. */
const PIECES = [
  { x: 90, y: 166, w: 84, h: 274, fill: '#EEE9FF', idea: 'translate(-64px, 70px) rotate(-24deg) scale(.62)' },
  { x: 192, y: 166, w: 232, h: 130, fill: '#6546D7', idea: 'translate(-92px, -120px) rotate(-14deg) scale(.7)' },
  { x: 442, y: 166, w: 108, h: 60, fill: '#DDF7EF', idea: 'translate(86px, -82px) rotate(18deg)' },
  { x: 442, y: 236, w: 108, h: 60, fill: '#FFE8F1', idea: 'translate(78px, 96px) rotate(-16deg)' },
  { x: 192, y: 314, w: 232, h: 126, fill: '#E3F1FF', idea: 'translate(-10px, 132px) rotate(9deg) scale(.72)' },
  { x: 442, y: 314, w: 108, h: 126, fill: '#EEE9FF', idea: 'translate(64px, 116px) rotate(26deg) scale(.66)' },
];

const BARS = [34, 52, 44, 66, 58, 84];
const CODE = [
  [0, 96, '#B9A8FF'],
  [18, 134, '#FFFFFF'],
  [18, 88, '#9FE6CF'],
  [36, 120, '#FFC2D9'],
  [36, 70, '#FFFFFF'],
  [18, 104, '#A9D3FF'],
  [0, 48, '#B9A8FF'],
] as const;

const css = (values: Record<string, string | number>) => values as CSSProperties;

/** Purely decorative; the stage rail beside it carries the same story in words. */
export function VisionScene({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 680 600" className="hv h-auto w-full" data-stage={stage} aria-hidden="true">
      <defs>
        <linearGradient id="hv-v" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#6546D7" />
          <stop offset="1" stopColor="#8FA8FF" />
        </linearGradient>
        <linearGradient id="hv-g" x1="0" y1="600" x2="640" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8FD9FF" />
          <stop offset=".5" stopColor="#6546D7" />
          <stop offset="1" stopColor="#8A3FFC" />
        </linearGradient>
      </defs>

      {/* The mark every idea is measured against */}
      <path
        className="hv-mark"
        d="M190 470 V250 C190 170 262 160 298 208 L394 376 C424 436 496 424 496 344 V150 M448 200 L496 148 L544 200"
        fill="none"
        stroke="#6546D7"
        strokeOpacity=".2"
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="hv-growth" fill="none">
        <path d="M24 584 C190 580 286 548 398 452 C500 364 560 236 616 96" pathLength={1} stroke="url(#hv-g)" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* System nodes, stage 2 */}
      <g className="hv-nodes">
        <g fill="none" stroke="#6546D7" strokeOpacity=".35" strokeWidth="2">
          <path d="M320 356 C320 410 150 396 150 450" />
          <path d="M320 356 V450" />
          <path d="M320 356 C320 410 490 396 490 450" />
        </g>
        <g fill="none" stroke="#6546D7" strokeWidth="4" strokeLinecap="round">
          <path className="nx-signal" pathLength={1} d="M320 356 C320 410 150 396 150 450" />
          <path className="nx-signal" pathLength={1} d="M320 356 V450" style={{ animationDelay: '.7s' }} />
          <path className="nx-signal" pathLength={1} d="M320 356 C320 410 490 396 490 450" style={{ animationDelay: '1.3s' }} />
        </g>
        {[
          [78, '#E3F1FF'],
          [248, '#EEE9FF'],
          [418, '#DDF7EF'],
        ].map(([x, fill]) => (
          <path
            key={x}
            d={`M${Number(x) + 24} 450 H${Number(x) + 144} V526 A24 24 0 0 1 ${Number(x) + 120} 550 H${x} V474 A24 24 0 0 1 ${Number(x) + 24} 450 Z`}
            fill={String(fill)}
            stroke="#fff"
            strokeWidth="2"
          />
        ))}
        <g fill="none" stroke="#6546D7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M136 486 L120 500 L136 514 M164 486 L180 500 L164 514" />
          <ellipse cx="320" cy="484" rx="24" ry="9" />
          <path d="M296 484 V516 C296 528 344 528 344 516 V484" />
          <path d="M470 516 H512 A14 14 0 0 0 511 488 A20 20 0 0 0 473 490 A13 13 0 0 0 470 516 Z" />
        </g>
      </g>

      <g className="hv-window">
        <path
          className="hv-frame"
          d="M98 104 H562 A8 8 0 0 1 570 112 V432 A28 28 0 0 1 542 460 H78 A8 8 0 0 1 70 452 V132 A28 28 0 0 1 98 104 Z"
          fill="#fff"
          fillOpacity=".94"
          stroke="#20213D"
          strokeOpacity=".12"
          strokeWidth="1.5"
        />
        <g className="hv-frame">
          <rect x="98" y="128" width="54" height="14" rx="7" fill="#20213D" />
          <rect x="402" y="130" width="40" height="10" rx="5" fill="#20213D" fillOpacity=".18" />
          <rect x="454" y="130" width="40" height="10" rx="5" fill="#20213D" fillOpacity=".18" />
          <circle cx="538" cy="135" r="11" fill="#FFC2D9" />
        </g>

        {PIECES.map((piece, index) => (
          <g key={piece.idea} className="hv-piece" style={css({ '--idea': piece.idea, '--d': `${index * 0.05}s` })}>
            <rect x={piece.x} y={piece.y} width={piece.w} height={piece.h} rx="14" fill={piece.fill} />
          </g>
        ))}

        <g className="hv-inner">
          <rect x="106" y="186" width="52" height="10" rx="5" fill="#6546D7" />
          {[212, 234, 256, 278].map((y, i) => (
            <rect key={y} x="106" y={y} width={[44, 50, 36, 46][i]} height="8" rx="4" fill="#20213D" fillOpacity=".22" />
          ))}
          <rect x="212" y="190" width="120" height="14" rx="7" fill="#fff" />
          <rect x="212" y="214" width="160" height="9" rx="4.5" fill="#fff" fillOpacity=".6" />
          <rect x="212" y="230" width="132" height="9" rx="4.5" fill="#fff" fillOpacity=".6" />
          <path d="M222 254 H284 A2 2 0 0 1 286 256 V268 A10 10 0 0 1 276 278 H214 A2 2 0 0 1 212 276 V264 A10 10 0 0 1 222 254 Z" fill="#fff" />
          <rect x="458" y="182" width="34" height="8" rx="4" fill="#20213D" fillOpacity=".3" />
          <rect x="458" y="198" width="62" height="12" rx="6" fill="#1F8A6C" />
          <rect x="458" y="252" width="34" height="8" rx="4" fill="#20213D" fillOpacity=".3" />
          <rect x="458" y="268" width="50" height="12" rx="6" fill="#C2447C" />
          {BARS.map((height, i) => (
            <rect
              key={height}
              className="hv-bar"
              style={css({ '--i': i })}
              x={214 + i * 33}
              y={424 - height}
              width="20"
              height={height}
              rx="6"
              fill={i === BARS.length - 1 ? 'url(#hv-v)' : '#9CC4F5'}
            />
          ))}
          {[336, 362, 388, 414].map((y) => (
            <g key={y}>
              <circle cx="464" cy={y} r="7" fill="#B9A8FF" />
              <rect x="480" y={y - 4} width="52" height="8" rx="4" fill="#20213D" fillOpacity=".22" />
            </g>
          ))}
        </g>
      </g>

      {/* Code, stage 3 */}
      <g className="hv-code">
        <path
          d="M40 318 H276 A8 8 0 0 1 284 326 V524 A28 28 0 0 1 256 552 H20 A8 8 0 0 1 12 544 V346 A28 28 0 0 1 40 318 Z"
          fill="#20213D"
        />
        <g transform="translate(44 354)">
          {CODE.map(([indent, width, fill], i) => (
            <rect key={i} className="line" style={css({ '--i': i })} x={indent} y={i * 25} width={width} height="9" rx="4.5" fill={fill} />
          ))}
        </g>
      </g>

      {/* Phone, stages 4 and 5 */}
      <g className="hv-phone">
        <rect x="510" y="238" width="132" height="268" rx="26" fill="#20213D" />
        <rect x="517" y="245" width="118" height="254" rx="20" fill="#fff" />
        <rect x="529" y="270" width="94" height="72" rx="12" fill="url(#hv-v)" />
        <rect x="529" y="354" width="60" height="10" rx="5" fill="#20213D" />
        <rect x="529" y="372" width="86" height="7" rx="3.5" fill="#20213D" fillOpacity=".22" />
        <rect x="529" y="394" width="43" height="44" rx="10" fill="#DDF7EF" />
        <rect x="580" y="394" width="43" height="44" rx="10" fill="#FFE8F1" />
        <rect x="529" y="452" width="94" height="26" rx="9" fill="#EEE9FF" />
        <rect x="554" y="462" width="44" height="7" rx="3.5" fill="#6546D7" />
      </g>

      <path className="hv-tip" d="M566 92 L650 34 L642 138 Z" fill="#7A3FF0" stroke="#7A3FF0" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}

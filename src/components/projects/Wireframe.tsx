import wireframes from '@/data/generated/wireframes.json';

type Box = [kind: string, x: number, y: number, w: number, h: number];

/**
 * The page's real structure, measured from the live site at 1440x900 and
 * reduced to boxes. It shows how the screen is organised; it is not an original
 * design file, and captions say so.
 */
export function Wireframe({ slug, className, ground = '#fff' }: { slug: string; className?: string; ground?: string }) {
  const boxes = (wireframes as unknown as Record<string, Box[]>)[slug] ?? [];

  return (
    <svg viewBox="0 0 360 225" className={className} role="img" aria-label="Page structure drawn as a wireframe">
      <rect width="360" height="225" fill={ground} />
      {boxes.map(([kind, x, y, w, h], index) => {
        if (kind === 'i') {
          return (
            <g key={index}>
              <rect x={x} y={y} width={w} height={h} rx="2" fill="#6546D7" fillOpacity=".07" stroke="#6546D7" strokeOpacity=".4" strokeWidth=".7" />
              {w > 40 && h > 30 ? (
                <path d={`M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`} stroke="#6546D7" strokeOpacity=".16" strokeWidth=".6" />
              ) : null}
            </g>
          );
        }
        if (kind === 'h') {
          const lines = Math.max(1, Math.round(h / 22));
          const step = h / lines;
          return Array.from({ length: lines }, (_, line) => (
            <rect
              key={`${index}-${line}`}
              x={x}
              y={y + line * step + step * 0.2}
              width={w * (line === lines - 1 && lines > 1 ? 0.66 : 0.94)}
              height={step * 0.6}
              rx="1.5"
              fill="#20213D"
              fillOpacity=".78"
            />
          ));
        }
        if (kind === 'b' || kind === 'f') {
          return <rect key={index} x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 4)} fill="#6546D7" fillOpacity={kind === 'b' ? 0.2 : 0.06} stroke="#6546D7" strokeWidth=".8" />;
        }
        return <rect key={index} x={x} y={y + h * 0.22} width={w} height={Math.max(1.6, h * 0.5)} rx="1" fill="#535D73" fillOpacity=".34" />;
      })}
    </svg>
  );
}

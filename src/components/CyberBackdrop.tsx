import { useMemo } from 'react';

/**
 * Quiet "cyber" backdrop for a section: layered angular planes with hairline edges, a sparse node
 * network fading out from one corner, and a soft glow. Inspired by luxury-facet and tech-network
 * backgrounds, but kept low-contrast so it reads as texture, never competing with the content.
 *
 * Place it as the first child of a section that has `relative isolate overflow-x-clip`.
 */
export function CyberBackdrop({
  tone = 'dark',
  side = 'right',
}: {
  /** dark: on ink sections (teal lines). light: on teal sections (white lines). */
  tone?: 'dark' | 'light';
  /** Which corner the network and glow sit in. */
  side?: 'left' | 'right';
}) {
  const ink = tone === 'dark';
  const line = ink ? '#85efe3' : '#ffffff';
  const flip = side === 'left';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Soft corner glow */}
      <div
        className={`absolute -top-[20%] h-[70%] w-[60%] rounded-full blur-[90px] ${flip ? '-left-[15%]' : '-right-[15%]'}`}
        style={{ background: ink ? 'rgba(24,180,162,0.16)' : 'rgba(255,255,255,0.22)' }}
      />

      {/* Layered angular planes with hairline edges */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        <g fill="#ffffff">
          <polygon points="1440,0 760,0 1180,520 1440,380" opacity={ink ? 0.025 : 0.08} />
          <polygon points="1440,380 1180,520 1440,900" opacity={ink ? 0.018 : 0.06} />
          <polygon points="0,900 0,640 520,900" opacity={ink ? 0.02 : 0.06} />
        </g>
        <g fill="none" stroke={line} strokeWidth="1" vectorEffect="non-scaling-stroke">
          <polyline points="760,0 1180,520 1440,380" opacity={ink ? 0.16 : 0.35} />
          <polyline points="1180,520 1440,900" opacity={ink ? 0.1 : 0.25} />
          <polyline points="0,640 520,900" opacity={ink ? 0.1 : 0.25} />
        </g>
      </svg>

      {/* Sparse node network, fading away from its corner */}
      <div
        className={`absolute top-0 h-[min(640px,80%)] w-[min(760px,85vw)] ${flip ? 'left-0' : 'right-0'}`}
        style={{
          maskImage: `radial-gradient(ellipse at ${flip ? '0% 0%' : '100% 0%'}, black 20%, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(ellipse at ${flip ? '0% 0%' : '100% 0%'}, black 20%, transparent 80%)`,
        }}
      >
        <Network color={line} strength={ink ? 1 : 1.6} flip={flip} />
      </div>
    </div>
  );
}

// Hand-placed nodes (in a 760 x 640 box) so the pattern is calm and identical on every load.
const NODES: [number, number][] = [
  [700, 40], [610, 95], [720, 170], [540, 30], [470, 140], [640, 250], [560, 200],
  [380, 60], [420, 250], [300, 150], [520, 330], [690, 360], [340, 330], [230, 60],
  [600, 450], [450, 420],
];

function Network({ color, strength, flip }: { color: string; strength: number; flip: boolean }) {
  // Join each node to its close neighbours: a light constellation rather than a dense mesh.
  const edges = useMemo(() => {
    const out: [number, number, number][] = [];
    NODES.forEach((a, i) =>
      NODES.forEach((b, j) => {
        if (j <= i) return;
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < 150) out.push([i, j, d]);
      }),
    );
    return out;
  }, []);

  return (
    <div className="h-full w-full" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <svg viewBox="0 0 760 640" className="h-full w-full animate-[shm-drift_18s_ease-in-out_infinite_alternate]">
      <g stroke={color} strokeWidth="0.8">
        {edges.map(([i, j, d]) => (
          <line
            key={`${i}-${j}`}
            x1={NODES[i][0]}
            y1={NODES[i][1]}
            x2={NODES[j][0]}
            y2={NODES[j][1]}
            opacity={(0.34 - d / 1000) * strength}
          />
        ))}
      </g>
      <g fill={color}>
        {NODES.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 4 === 0 ? 7 : 5} opacity={0.06 * strength} />
            <circle
              cx={x}
              cy={y}
              r={i % 4 === 0 ? 2.4 : 1.6}
              opacity={0.45 * strength}
              className={i % 3 === 0 ? 'animate-[shm-twinkle_4s_ease-in-out_infinite]' : undefined}
              style={{ animationDelay: `${(i % 5) * 0.7}s` }}
            />
          </g>
        ))}
      </g>
    </svg>
    </div>
  );
}

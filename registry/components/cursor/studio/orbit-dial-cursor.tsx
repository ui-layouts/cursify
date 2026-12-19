'use client';

import { type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function OrbitDialCursor({ children, size = 72, accent = '#ff7438' }: {
  children: ReactNode;
  size?: number;
  accent?: string;
}) {
  const { bind, overlay, track } = useSurface();

  function tilt(event: PointerEvent<HTMLDivElement>) {
    const p = track(event);
    if (!p || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    p.node.style.setProperty('--spin', p.u * 180 + 'deg');
    p.node.style.setProperty('--lean', (p.v - 0.5) * 130 + 'deg');
  }

  return (
    <div {...bind} onPointerMove={tilt} onPointerEnter={tilt}>
      {children}
      <div aria-hidden style={{ ...overlay, width: size, height: size, perspective: size * 6 }}>
        <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
          transform: 'rotateZ(var(--spin, 30deg)) rotateX(var(--lean, 20deg))' }}>
          {[0, 1, 2].map(i => (
            <i key={i} style={{
              position: 'absolute', inset: i * size / 12, borderRadius: '50%',
              transform: 'rotateY(' + i * 58 + 'deg) rotateX(' + i * 26 + 'deg)',
              border: '2px solid ' + (i === 1 ? accent : '#eee'),
              boxShadow: 'inset 0 1px 2px #0006, 0 1px 2px #0007',
            }} />
          ))}
          <i style={{ position: 'absolute', inset: '43%', background: accent, borderRadius: '50%' }} />
        </div>
      </div>
    </div>
  );
}

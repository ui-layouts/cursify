'use client';

import { type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function GlassPrismCursor({ children, size = 66 }: {
  children: ReactNode;
  size?: number;
}) {
  const { bind, overlay, track } = useSurface();
  const edge = size / Math.SQRT2;
  const height = edge * Math.sqrt(3) / 2;
  const palette = ['#f4faffcc', '#80aaff88', '#ffb7da99', '#88fae6aa'];

  function turn(event: PointerEvent<HTMLDivElement>) {
    const p = track(event);
    if (!p || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    p.node.style.setProperty('--yaw', p.u * 270 + 'deg');
    p.node.style.setProperty('--pitch', 50 - p.v * 100 + 'deg');
  }

  return (
    <div {...bind} onPointerEnter={turn} onPointerMove={turn}>
      {children}
      <div aria-hidden style={{ ...overlay, width: size, height: size, perspective: size * 5 }}>
        <div style={{
          position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
          transform: 'rotateX(var(--pitch, 22deg)) rotateY(var(--yaw, 28deg))',
        }}>
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{
              position: 'absolute', left: (size - edge) / 2, bottom: '50%',
              width: edge, height, transformOrigin: 'bottom center',
              clipPath: 'polygon(50% 0, 100% 100%, 0 100%)',
              background: 'linear-gradient(140deg, white, ' + palette[i % 4] + ' 55%, #392873aa)',
              transform: 'rotateY(' + i * 90 + 'deg) translateZ(' + edge / 2 +
                'px) rotateX(' + (i < 4 ? 35.264 : 144.736) + 'deg)',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

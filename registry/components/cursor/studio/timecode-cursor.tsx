'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function TimecodeCursor({ children, duration }: {
  children: ReactNode;
  duration: number;
}) {
  const { bind, overlay, track } = useSurface();
  const label = useRef<HTMLSpanElement>(null);

  function scrub(event: PointerEvent<HTMLDivElement>) {
    const point = track(event);
    if (!point || !label.current) return;
    const seconds = Math.floor(point.u * Math.max(0, duration));
    const minutes = Math.floor(seconds / 60);
    label.current.textContent = minutes + ':' + String(seconds % 60).padStart(2, '0');
  }

  return (
    <div {...bind} onPointerEnter={scrub} onPointerMove={scrub}>
      {children}
      <i aria-hidden style={{
        ...overlay, top: '50%', width: 1, height: '100%', background: '#ff6433',
      }} />
      <span aria-hidden ref={label} style={{
        ...overlay, left: 'clamp(36px, var(--x), 100% - 36px)', top: 16,
        font: '12px monospace', padding: '4px 8px', background: '#ff6433',
        color: '#151515', borderRadius: 6,
      }} />
    </div>
  );
}

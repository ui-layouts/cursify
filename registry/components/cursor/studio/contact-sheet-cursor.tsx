'use client';

import { useState, type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function ContactSheetCursor({ children, images }: {
  children: ReactNode;
  images: Record<string, string[]>;
}) {
  const { bind, overlay, track, hide } = useSurface();
  const [project, setProject] = useState('');

  function preview(event: PointerEvent<HTMLDivElement>) {
    const p = track(event);
    const row = (event.target as Element).closest<HTMLElement>('[data-project]');
    const key = row?.dataset.project;
    if (!p || !row || !p.node.contains(row) || !key || !Array.isArray(images[key])) return hide();
    if (key !== project) setProject(key);
    const dx = p.x > p.width / 2 ? -78 : 78;
    p.node.style.setProperty('--offset', dx + 'px');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      p.node.style.setProperty('--fan', 6 + p.v * 16 + 'deg');
    }
  }

  return (
    <div {...bind} onPointerEnter={preview} onPointerMove={preview} onScroll={hide}>
      {children}
      <div aria-hidden style={{
        ...overlay, width: 84, height: 102, perspective: 420,
        left: 'clamp(62px, var(--x) + var(--offset), 100% - 62px)',
        top: 'clamp(68px, var(--y), 100% - 68px)',
      }}>
        {images[project]?.slice(0, 3).map((src, i, list) => {
          const index = i - (list.length - 1) / 2;
          return (
            <div key={i} style={{
              position: 'absolute', inset: 0, border: '3px solid white', borderRadius: 5,
              background: 'white url(' + JSON.stringify(src) + ') center / cover',
              boxShadow: '0 3px 10px #0003', transformOrigin: '50% 90%',
              transform: 'rotateY(-12deg) rotateZ(calc(' + index + ' * var(--fan, 12deg)))',
            }} />
          );
        })}
      </div>
    </div>
  );
}

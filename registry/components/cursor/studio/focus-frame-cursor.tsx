'use client';

import { type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function FocusFrameCursor({ children, color = '#f97316' }: {
  children: ReactNode;
  color?: string;
}) {
  const { bind, overlay, track, hide } = useSurface();

  function focus(event: PointerEvent<HTMLDivElement>) {
    const point = track(event);
    if (!point) return;
    const target = (event.target as Element).closest('a,button,[data-frame]');
    if (!target || !point.node.contains(target)) return hide();
    const box = target.getBoundingClientRect();
    const root = point.node.getBoundingClientRect();
    const style = point.node.style;
    style.setProperty('--left', (box.left - root.left) * point.width / root.width + 'px');
    style.setProperty('--top', (box.top - root.top) * point.height / root.height + 'px');
    style.setProperty('--w', box.width * point.width / root.width + 'px');
    style.setProperty('--h', box.height * point.height / root.height + 'px');
  }

  return (
    <div {...bind} onPointerEnter={focus} onPointerMove={focus} onScroll={hide}>
      {children}
      <div aria-hidden style={{
        ...overlay, transform: 'none', left: 'var(--left)', top: 'var(--top)',
        width: 'var(--w)', height: 'var(--h)', color,
      }}>
        {[0, 1, 2, 3].map(i => (
          <i key={i} style={{
            position: 'absolute', width: 10, height: 10,
            left: i === 0 || i === 3 ? 0 : 'calc(100% - 10px)',
            top: i < 2 ? 0 : 'calc(100% - 10px)',
            transform: 'rotate(' + i * 90 + 'deg)',
            borderLeft: '2px solid', borderTop: '2px solid',
          }} />
        ))}
      </div>
    </div>
  );
}

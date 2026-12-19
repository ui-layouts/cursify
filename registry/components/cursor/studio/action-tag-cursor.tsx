'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function ActionTagCursor({ children, color = '#222' }: {
  children: ReactNode;
  color?: string;
}) {
  const { bind, overlay, track, hide } = useSurface();
  const tag = useRef<HTMLSpanElement>(null);

  function label(event: PointerEvent<HTMLDivElement>) {
    const point = track(event);
    const target = (event.target as Element).closest<HTMLElement>('[data-action]');
    const text = target?.dataset.action;
    if (!point || !target || !point.node.contains(target) || !text || !tag.current) return hide();
    if (tag.current.textContent !== text) tag.current.textContent = text;
    const badge = tag.current;
    badge.style.left = Math.max(0, Math.min(point.width - badge.offsetWidth,
      point.x + 14 + badge.offsetWidth > point.width ? point.x - badge.offsetWidth - 14 : point.x + 14)) + 'px';
    badge.style.top = Math.max(0, Math.min(point.height - badge.offsetHeight, point.y - 36)) + 'px';
  }

  return (
    <div {...bind} onPointerMove={label} onPointerEnter={label} onScroll={hide}>
      {children}
      <span aria-hidden ref={tag} style={{
        ...overlay, transform: 'none', padding: '6px 12px', borderRadius: 24,
        font: '500 12px/16px system-ui', color: 'white', background: color,
        maxWidth: '100%', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden',
        boxShadow: '0 3px 10px #0002',
      }} />
    </div>
  );
}

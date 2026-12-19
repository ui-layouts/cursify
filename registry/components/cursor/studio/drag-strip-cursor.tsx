'use client';

import { useRef, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function DragStripCursor({ children, label = 'Gallery' }: {
  children: ReactNode;
  label?: string;
}) {
  const { bind, overlay, track } = useSurface();
  const rail = useRef<HTMLDivElement>(null);
  const origin = useRef<{ x: number; scroll: number; id: number } | null>(null);

  function release() {
    origin.current = null;
    bind.ref.current?.style.removeProperty('--grip');
  }

  return (
    <div {...bind} onPointerDown={event => {
      if (event.pointerType === 'touch' || !event.isPrimary || event.button !== 0 || !rail.current) return;
      origin.current = { x: event.clientX, scroll: rail.current.scrollLeft, id: event.pointerId };
    }} onPointerMove={event => {
      const p = track(event);
      const from = origin.current;
      if (!p || !from || !rail.current || from.id !== event.pointerId) return;
      if (!event.buttons) return release();
      const dx = event.clientX - from.x;
      if (Math.abs(dx) < 4 && !p.node.hasPointerCapture(event.pointerId)) return;
      p.node.setPointerCapture(event.pointerId);
      p.node.style.setProperty('--grip', '0.8');
      rail.current.scrollLeft = from.scroll - dx;
    }} onPointerUp={release} onLostPointerCapture={release}
      onPointerCancel={() => { release(); bind.onPointerCancel(); }}>
      <div ref={rail} tabIndex={0} role="region" aria-label={label}
        onDragStart={event => event.preventDefault()}
        style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollbarWidth: 'none',
          userSelect: 'none', cursor: 'grab', outlineOffset: -3 }}>
        {children}
      </div>
      <span aria-hidden style={{
        ...overlay, left: 'clamp(32px, var(--x), 100% - 32px)',
        top: 'clamp(22px, var(--y), 100% - 22px)',
        transform: 'translate(-50%, -50%) scale(var(--grip, 1))',
        color: '#222', background: 'white', borderRadius: 30,
        font: '18px/1 system-ui', padding: '10px 14px', boxShadow: '0 4px 14px #0003',
      }}>‹   ›</span>
    </div>
  );
}

'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function PixelRulerCursor({ children, color = '#2166f3' }: {
  children: ReactNode;
  color?: string;
}) {
  const { bind, overlay, track, hide } = useSurface();
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const label = useRef<HTMLSpanElement>(null);

  function measure(event: PointerEvent<HTMLDivElement>) {
    if (start.current && start.current.id !== event.pointerId) return;
    const p = track(event);
    if (!p || !label.current) return;
    const origin = start.current ?? p;
    const w = Math.abs(p.x - origin.x);
    const h = Math.abs(p.y - origin.y);
    p.node.style.setProperty('--left', Math.min(p.x, origin.x) + 'px');
    p.node.style.setProperty('--top', Math.min(p.y, origin.y) + 'px');
    p.node.style.setProperty('--w', w + 'px');
    p.node.style.setProperty('--h', h + 'px');
    label.current.textContent = start.current
      ? Math.round(w) + ' × ' + Math.round(h)
      : Math.round(p.x) + ', ' + Math.round(p.y);
  }

  function reset() {
    start.current = null;
    hide();
  }

  return (
    <div {...bind} style={{ ...bind.style, userSelect: 'none', cursor: 'crosshair' }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        const p = track(event);
        if (!p) return;
        event.preventDefault();
        p.node.setPointerCapture(event.pointerId);
        start.current = { x: p.x, y: p.y, id: event.pointerId };
        measure(event);
      }}
      onPointerEnter={measure} onPointerMove={measure}
      onLostPointerCapture={reset} onPointerCancel={reset} onPointerUp={reset}>
      {children}
      <div aria-hidden style={{
        ...overlay, transform: 'none', left: 'var(--left)', top: 'var(--top)',
        width: 'var(--w)', height: 'var(--h)', outline: '1px dashed ' + color,
        background: 'color-mix(in srgb, ' + color + ' 12%, transparent)',
      }} />
      <span aria-hidden ref={label} style={{
        ...overlay, top: 'clamp(16px, var(--y) - 24px, 100% - 16px)',
        left: 'clamp(52px, var(--x), 100% - 52px)', whiteSpace: 'nowrap',
        font: '12px monospace', color: 'white', background: color, padding: '5px 8px', borderRadius: 5,
      }} />
    </div>
  );
}

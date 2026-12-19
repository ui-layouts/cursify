'use client';

import { useRef, type PointerEvent } from 'react';
import { useSurface } from './use-surface';

export default function ChartProbeCursor({ values, label, color = '#087e68' }: {
  values: number[];
  label: string;
  color?: string;
}) {
  const { bind, overlay, track } = useSurface();
  const readout = useRef<HTMLSpanElement>(null);
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = values.map((value, i) => ({
    x: values.length === 1 ? 50 : 5 + 90 * i / (values.length - 1),
    y: max === min ? 50 : 80 - 52 * (value - min) / (max - min),
  }));

  function probe(event: PointerEvent<HTMLDivElement>) {
    const p = track(event);
    if (!p || !readout.current) return;
    const fraction = Math.min(1, Math.max(0, (100 * p.u - 5) / 90));
    const i = Math.round(fraction * (points.length - 1));
    p.node.style.setProperty('--x', points[i].x + '%');
    p.node.style.setProperty('--y', points[i].y + '%');
    readout.current.textContent = String(values[i]);
  }

  return (
    <div {...bind} onPointerMove={probe} onPointerEnter={probe} style={{ ...bind.style, color }}>
      <svg role="img" aria-label={label + ' — ' + values.join(', ')}
        viewBox="0 0 100 100" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: 220 }}>
        {[28, 54, 80].map(y => <path key={y} d={'M5 ' + y + 'h90'} stroke="currentColor"
          opacity=".2" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        <polyline points={points.map(p => p.x + ',' + p.y).join(' ')}
          stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round"
          vectorEffect="non-scaling-stroke" />
      </svg>
      {points.map((p, i) => <i key={i} aria-hidden style={{
        ...overlay, opacity: 1, left: p.x + '%', top: p.y + '%',
        width: 5, height: 5, borderRadius: '50%', background: color,
      }} />)}
      <i aria-hidden style={{ ...overlay, top: '50%', height: '100%', width: 1, background: color }} />
      <i aria-hidden style={{ ...overlay, left: '50%', width: '100%', height: 1, background: color }} />
      <i aria-hidden style={{ ...overlay, width: 12, height: 12, borderRadius: '50%',
        border: '2px solid white', background: color }} />
      <span aria-hidden ref={readout} style={{
        ...overlay, top: 20, left: 'clamp(32px, var(--x), 100% - 32px)',
        background: color, color: 'white', font: '13px monospace', padding: '5px 9px', borderRadius: 6,
      }} />
    </div>
  );
}

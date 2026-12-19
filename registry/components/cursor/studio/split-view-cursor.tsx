'use client';

import { useState } from 'react';

export default function SplitViewCursor({ before, after, alt }: {
  before: string;
  after: string;
  alt: string;
}) {
  const [split, setSplit] = useState(50);
  const [focused, setFocused] = useState(false);
  const position = split + '%';
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={before} alt={alt} style={{ display: 'block', width: '100%' }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt="" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
        clipPath: 'inset(0 0 0 ' + position + ')',
      }} />
      <div aria-hidden style={{
        position: 'absolute', left: position, top: 0, height: '100%', width: 2, background: 'white',
        boxShadow: '0 0 4px #0005',
      }}>
        <span style={{
          display: 'grid', placeItems: 'center', position: 'absolute', top: '50%',
          transform: 'translate(-50%, -50%)', background: 'white', color: '#222',
          borderRadius: '50%', width: 36, height: 36,
          outline: focused ? '2px solid #2563eb' : undefined, boxShadow: '0 3px 12px #0003',
        }}>↔</span>
      </div>
      <input type="range" aria-label="Before image percentage" value={split}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        onChange={event => setSplit(event.currentTarget.valueAsNumber)}
        onPointerMove={event => {
          if (event.pointerType !== 'mouse' || event.buttons) return;
          const rect = event.currentTarget.getBoundingClientRect();
          setSplit(Math.max(0, Math.min(100, Math.round(100 * (event.clientX - rect.left) / rect.width))));
        }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'ew-resize', margin: 0 }}
      />
    </div>
  );
}

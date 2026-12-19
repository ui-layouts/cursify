'use client';

import { type ReactNode } from 'react';
import { useSurface } from './use-surface';

export default function ReadingRailCursor({ children, lineHeight = 28, color = '#fbbf24' }: {
  children: ReactNode;
  lineHeight?: number;
  color?: string;
}) {
  const { bind, overlay } = useSurface();
  return (
    <div {...bind}>
      {children}
      <div aria-hidden style={{
        ...overlay, left: 0, width: '100%', height: lineHeight, transform: 'translateY(-50%)',
        background: 'color-mix(in srgb, ' + color + ' 18%, transparent)',
        borderLeft: '3px solid ' + color, borderRadius: 2,
      }} />
    </div>
  );
}

'use client';

import { useRef, type PointerEvent } from 'react';
import { useSurface } from './use-surface';

export default function DetailLoupeCursor({ src, alt, zoom = 2.4, size = 136 }: {
  src: string;
  alt: string;
  zoom?: number;
  size?: number;
}) {
  const { bind, overlay, track } = useSurface();
  const lens = useRef<HTMLDivElement>(null);

  function inspect(event: PointerEvent<HTMLDivElement>) {
    const p = track(event);
    if (!p || !lens.current) return;
    const scale = Math.max(1, zoom);
    lens.current.style.backgroundSize = p.width * scale + 'px ' + p.height * scale + 'px';
    lens.current.style.backgroundPosition =
      (size / 2 - p.x * scale) + 'px ' + (size / 2 - p.y * scale) + 'px';
  }

  return (
    <div {...bind} onPointerMove={inspect} onPointerEnter={inspect}>
      {/* Native dimensions keep the lens aligned with the full image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={{ display: 'block', width: '100%', height: 'auto' }} />
      <div aria-hidden ref={lens} style={{
        ...overlay, width: size, height: size, borderRadius: '50%',
        backgroundImage: 'url(' + JSON.stringify(src) + ')', backgroundRepeat: 'no-repeat',
        boxShadow: '0 0 0 2px white, 0 8px 22px #0003, inset 0 0 8px #0002',
      }} />
    </div>
  );
}

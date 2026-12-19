import { useRef as useSurfaceRef, type PointerEvent as SurfaceEvent } from 'react';

function useSurface() {
  const surface = useSurfaceRef<HTMLDivElement>(null);

  function hide() {
    surface.current?.style.setProperty('--visible', '0');
  }

  function track(event: SurfaceEvent<HTMLDivElement>) {
    const node = event.currentTarget;
    if (event.pointerType === 'touch') {
      hide();
      return;
    }
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const width = node.clientWidth;
    const height = node.clientHeight;
    const u = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const v = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const x = u * width;
    const y = v * height;
    node.style.setProperty('--x', x + 'px');
    node.style.setProperty('--y', y + 'px');
    node.style.setProperty('--visible', '1');
    return { node, x, y, u, v, width, height };
  }

  const bind = {
    ref: surface,
    onPointerMove: track,
    onPointerEnter: track,
    onPointerLeave: hide,
    onPointerCancel: hide,
    onBlur: hide,
    style: { position: 'relative', isolation: 'isolate', overflow: 'hidden' } as const,
  };

  const overlay = {
    position: 'absolute',
    zIndex: 1,
    pointerEvents: 'none',
    opacity: 'var(--visible, 0)',
    left: 'var(--x, 50%)',
    top: 'var(--y, 50%)',
    transform: 'translate(-50%, -50%)',
  } as const;

  return { bind, overlay, track, hide };
}

export { useSurface };

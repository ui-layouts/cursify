import React from 'react';

export const AllComponens = [
  {
    href: '/components/verticle-bars',
    id: 'verticle-bars',
    componentName: 'Verticle Bars',
    iframe: true,
    filePath: 'registry/components/pattern/verticle-bars/verticle-bars.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/verticle-bars')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/horizontal-bars',
    id: 'horizontal-bars',
    componentName: 'Horizontal Bars',
    iframe: true,
    filePath: 'registry/components/pattern/horizontal-bars/horizontal-bars.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/horizontal-bars')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/interactive-dots',
    id: 'interactive-dots',
    componentName: 'Dots Pattern',
    iframe: true,
    filePath:
      'registry/components/pattern/interactive-dots/interactive-dots.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/interactive-dots')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/sliding-ease',
    id: 'sliding-ease',
    componentName: 'Sliding Ease',
    iframe: true,
    filePath: 'registry/components/pattern/sliding-ease/sliding-ease.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/sliding-ease')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/delicate-ascii-dots',
    id: 'delicate-ascii-dots',
    componentName: 'Delicate Ascii Dots',
    iframe: true,
    filePath:
      'registry/components/pattern/delicate-ascii-dots/delicate-ascii-dots.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/delicate-ascii-dots')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/blinking-ascii-dots',
    id: 'blinking-ascii-dots',
    componentName: 'Blinking Ascii Dots',
    iframe: true,
    filePath: 'registry/components/pattern/blinking-ascii-dots.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/blinking-ascii-dots')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/dot-particles',
    id: 'dot-particles',
    componentName: 'Dot Particles',
    iframe: true,
    filePath: 'registry/components/pattern/dot-particles/dot-particles.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/dot-particles')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/smooth-wavy-canvas',
    id: 'smooth-wavy-canvas',
    componentName: 'Smooth Wavy',
    iframe: true,
    filePath:
      'registry/components/pattern/smooth-wavy-canvas/smooth-wavy-canvas.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/smooth-wavy-canvas')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/black-white-blobs',
    id: 'black-white-blobs',
    componentName: 'Black White Blobs',
    iframe: true,
    filePath:
      'registry/components/pattern/black-white-blobs/black-white-blobs.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/black-white-blobs')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/flowing-ribbons',
    id: 'flowing-ribbons',
    componentName: 'Flowing Ribbons',
    iframe: true,
    filePath: 'registry/components/pattern/flowing-ribbons/flowing-ribbons.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/flowing-ribbons')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/flowing-dots',
    id: 'flowing-dots',
    componentName: 'Flowing Dots',
    iframe: true,
    filePath: 'registry/components/pattern/flowing-dots/flowing-dots.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/pattern/flowing-dots')
    ),
    comMessage: 'Move Mouse To see the Effect',
    isAlert: 'New',
    type: 'pattern',
  },
  {
    href: '/components/focus-frame-cursor',
    id: 'focus-frame-cursor',
    componentName: 'Focus Frame Cursor',
    filePath: 'registry/components/cursor/studio/focus-frame-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.FocusFrameDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/action-tag-cursor',
    id: 'action-tag-cursor',
    componentName: 'Action Tag Cursor',
    filePath: 'registry/components/cursor/studio/action-tag-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.ActionTagDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/reading-rail-cursor',
    id: 'reading-rail-cursor',
    componentName: 'Reading Rail Cursor',
    filePath: 'registry/components/cursor/studio/reading-rail-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.ReadingRailDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/timecode-cursor',
    id: 'timecode-cursor',
    componentName: 'Timecode Cursor',
    filePath: 'registry/components/cursor/studio/timecode-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.TimecodeDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/chart-probe-cursor',
    id: 'chart-probe-cursor',
    componentName: 'Chart Probe Cursor',
    filePath: 'registry/components/cursor/studio/chart-probe-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.ChartProbeDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/pixel-ruler-cursor',
    id: 'pixel-ruler-cursor',
    componentName: 'Pixel Ruler Cursor',
    filePath: 'registry/components/cursor/studio/pixel-ruler-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.PixelRulerDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/detail-loupe-cursor',
    id: 'detail-loupe-cursor',
    componentName: 'Detail Loupe Cursor',
    filePath: 'registry/components/cursor/studio/detail-loupe-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.DetailLoupeDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/split-view-cursor',
    id: 'split-view-cursor',
    componentName: 'Split View Cursor',
    filePath: 'registry/components/cursor/studio/split-view-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.SplitViewDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/drag-strip-cursor',
    id: 'drag-strip-cursor',
    componentName: 'Drag Strip Cursor',
    filePath: 'registry/components/cursor/studio/drag-strip-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.DragStripDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/glass-prism-cursor',
    id: 'glass-prism-cursor',
    componentName: 'Glass Prism Cursor',
    filePath: 'registry/components/cursor/studio/glass-prism-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.GlassPrismDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/orbit-dial-cursor',
    id: 'orbit-dial-cursor',
    componentName: 'Orbit Dial Cursor',
    filePath: 'registry/components/cursor/studio/orbit-dial-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.OrbitDialDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/contact-sheet-cursor',
    id: 'contact-sheet-cursor',
    componentName: 'Contact Sheet Cursor',
    filePath: 'registry/components/cursor/studio/contact-sheet-cursor.tsx',
    componentSrc: React.lazy(() =>
      import('@/registry/components/cursor/studio/examples').then(module => ({ default: module.ContactSheetDemo }))
    ),
    isAlert: 'New',
    comMessage: 'Move over the preview',
  },
  {
    href: '/components/smooth-cursor-follower',
    id: 'smooth-cursor-follower',
    componentName: 'Smooth Cursor Follower',
    iframe: true,
    filePath: 'registry/components/cursor/common/smooth-cursor-follower.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/smooth-cursor-follower')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/neural-glow',
    id: 'neural-glow',
    componentName: 'Neural Glow Cursor',
    filePath: 'registry/components/cursor/neural-glow/index.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/neural-glow')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/bubble-cursor',
    id: 'bubble-cursor',
    componentName: 'Bubble Cursor',
    filePath: 'registry/components/cursor/common/bubble-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/bubble-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },

  {
    href: '/components/snowflake-cursor',
    id: 'snowflake-cursor',
    componentName: 'Snowflake Cursor',
    filePath: 'registry/components/cursor/common/snowflake-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/snowflake-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/rainbow-cursor',
    id: 'rainbow-cursor',
    componentName: 'Rainbow Cursor',
    filePath: 'registry/components/cursor/common/rainbow-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/rainbow-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/blob-cursor',
    id: 'blob-cursor',
    componentName: 'Blob Cursor',
    filePath: 'registry/components/cursor/blob-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/blob-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/character-cursor',
    id: 'character-cursor',
    componentName: 'Character Cursor',
    filePath: 'registry/components/cursor/common/character-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/character-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/clickeffect-cursor',
    id: 'clickeffect-cursor',
    componentName: 'Click Cursor',
    filePath: 'registry/components/cursor/common/clickeffect-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/clickeffect-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/follow-cursor',
    id: 'follow-cursor',
    componentName: 'Follow Cursor',
    filePath: 'registry/components/cursor/common/follow-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/follow-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/magnetic-cursor',
    id: 'magnetic-cursor',
    componentName: 'Magnetic Cursor',
    filePath: 'registry/components/cursor/common/magnetic-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/magnetic-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/springy-cursor',
    id: 'springy-cursor',
    componentName: 'Springy Cursor',
    filePath: 'registry/components/cursor/common/springy-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/springy-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/arrow-cursor',
    id: 'arrow-cursor',
    componentName: 'Arrow Cursor',
    filePath: 'registry/components/cursor/common/arrow-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/arrow-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/trail-cursor',
    id: 'trail-cursor',
    componentName: 'Trail Cursor',
    filePath: 'registry/components/cursor/common/trail-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/trail-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/fairydust-cursor',
    id: 'fairydust-cursor',
    componentName: 'Fairydust Cursor',
    filePath: 'registry/components/cursor/fairydust/index.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/fairydust')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/neon-cursor',
    id: 'neon-cursor',
    componentName: 'Neon Cursor',
    filePath: 'registry/components/cursor/neoncursor/index.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/neoncursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/textflag-cursor',
    id: 'textflag-cursor',
    componentName: 'Textflag Cursor',
    filePath: 'registry/components/cursor/text-flag/index.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/text-flag')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/canvas-cursor',
    id: 'canvas-cursor',
    componentName: 'Canvas Cursor',
    filePath: 'registry/components/cursor/common/canvas-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/canvas-cursor')
    ),
    isAlert: 'udpate',
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/fluid-cursor',
    id: 'fluid-cursor',
    componentName: 'Fluid Cursor',
    filePath: 'registry/components/cursor/common/fluid-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/fluid-cursor')
    ),
    isAlert: 'New',

    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/glitch-cursor',
    id: 'glitch-cursor',
    componentName: 'Glitch Cursor',
    filePath: 'registry/components/cursor/common/glitch-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/glitch-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/gradient-cursor',
    id: 'gradient-cursor',
    componentName: 'Gradient Cursor',
    filePath: 'registry/components/cursor/common/gradient-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/gradient-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/multi-cursor',
    id: 'multi-cursor',
    componentName: 'Multi Cursor',
    filePath: 'registry/components/cursor/common/multi-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/multi-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/scaling-cursor',
    id: 'scaling-cursor',
    componentName: 'Scaling Cursor',
    filePath: 'registry/components/cursor/common/scaling-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/scaling-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/texticon-cursor',
    id: 'texticon-cursor',
    componentName: 'TextIcon Cursor',
    filePath: 'registry/components/cursor/common/text-icon-cursor-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/text-icon-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/3d-cursor',
    id: '3d-cursor',
    componentName: '3D Cursor',
    filePath: 'registry/components/cursor/common/threed-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/threed-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/ripple-cursor',
    id: 'ripple-cursor',
    componentName: 'Ripple Cursor',
    filePath: 'registry/components/cursor/common/ripple-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/ripple-cursor')
    ),
    isAlert: 'New',

    comMessage: 'Move Mouse To see the Effect',
  },
  {
    href: '/components/spotlight-cursor',
    id: 'spotlight-cursor',
    componentName: 'Spotlight Cursor',
    filePath: 'registry/components/cursor/common/spotlight-cursor.tsx',
    componentSrc: React.lazy(
      () => import('@/registry/components/cursor/common/spotlight-cursor')
    ),
    comMessage: 'Move Mouse To see the Effect',
  },
];

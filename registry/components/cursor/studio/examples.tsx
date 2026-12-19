'use client';

import type { ComponentType } from 'react';
import FocusFrameCursor from './focus-frame-cursor';
import ActionTagCursor from './action-tag-cursor';
import ReadingRailCursor from './reading-rail-cursor';
import TimecodeCursor from './timecode-cursor';
import ChartProbeCursor from './chart-probe-cursor';
import PixelRulerCursor from './pixel-ruler-cursor';
import DetailLoupeCursor from './detail-loupe-cursor';
import SplitViewCursor from './split-view-cursor';
import DragStripCursor from './drag-strip-cursor';
import GlassPrismCursor from './glass-prism-cursor';
import OrbitDialCursor from './orbit-dial-cursor';
import ContactSheetCursor from './contact-sheet-cursor';

function relief(paper: string, ink: string, sun: string) {
  const lines = Array.from({ length: 52 }, (_, i) => {
    const y = 155 + i * 6;
    return '<path d="M-10 ' + y + ' Q105 ' + (y - 112) +
      ' 225 ' + (y + 10) + ' T460 ' + (y - 28 + i * 2) +
      ' T730 ' + (y + 16) + '" />';
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
    <rect width="640" height="400" fill="${paper}"/>
    <circle cx="410" cy="128" r="86" fill="${sun}"/>
    <g stroke="${ink}" stroke-width="2" fill="none">${lines}</g>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

const print = relief('#f3e8d3', '#283735', '#fd602d');
const night = relief('#142632', '#7ec1c7', '#e5ecbd');
const rose = relief('#e4bfb9', '#761f36', '#fff1db');
const moss = relief('#bebf9b', '#19443e', '#fbd458');
const images = {
  Coast: [rose, night, print],
  Canopy: [print, rose, moss],
  Dusk: [moss, print, night],
  Bloom: [night, moss, rose],
};

function Artwork({ dark = false }) {
  return <div style={{ aspectRatio: '8/5', background: 'url("' + (dark ? night : print) + '") center / cover' }} />;
}

const cards = [night, rose, moss, print].map((src, i) => (
  <div key={src} style={{
    flex: '0 0 54%', aspectRatio: '4/5', borderRadius: 12, padding: 14,
    background: 'url("' + src + '") center / cover', color: i ? '#222' : '#fff',
    font: '12px monospace',
  }}>0{i + 1}</div>
));

function Projects() {
  return (
    <div style={{ padding: '12px 0' }}>
      {Object.keys(images).map((name, i) => (
        <div key={name} data-frame="" data-project={name}
          data-action={['Identity', 'Photography', 'Editorial', 'Packaging'][i]}
          style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 12px',
            borderBottom: '1px solid #2222', font: '500 22px system-ui', letterSpacing: '-0.04em' }}>
          <small style={{ font: '12px monospace', opacity: 0.6 }}>0{i + 1}</small>
          {name}
          <span style={{ marginLeft: 'auto', font: '12px monospace' }}>{2026 - i}</span>
        </div>
      ))}
    </div>
  );
}

function Article() {
  return (
    <div style={{ padding: '12px 18px', font: '19px/30px Georgia, serif' }}>
      At first light, the tide had erased every footprint on the beach.
      We set a sheet of paper on the sand and traced the edge of each wave.
      By noon we had a drawing of the coast that looked more like a record of time.
    </div>
  );
}

function Waveform() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, height: 160 }}>
      {Array.from({ length: 82 }, (_, i) => (
        <div key={i} style={{ flex: 1, borderRadius: 2, background: '#363631',
          height: 5 + 90 * Math.abs(Math.cos(i * 0.12) * Math.sin(1 + i * 3.7)) }} />
      ))}
    </div>
  );
}

function example(hint: string, Effect: ComponentType) {
  return function Preview() {
    return (
      <div style={{ display: 'grid', placeItems: 'center', minHeight: 400, height: '100%',
        padding: '76px 6% 36px', background: '#f8f8f6', color: '#242421', gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <div style={{ width: '100%', maxWidth: 480 }}>
          <Effect />
          <div style={{ textAlign: 'center', marginTop: 24, color: '#66665f', font: '13px/20px system-ui' }}>
            {hint}
          </div>
        </div>
      </div>
    );
  };
}

export const FocusFrameDemo = example(
  'Hover a row to frame it',
  () => <FocusFrameCursor><Projects /></FocusFrameCursor>
);

export const ActionTagDemo = example(
  'Hover a project to see its discipline',
  () => <ActionTagCursor><Projects /></ActionTagCursor>
);

export const ReadingRailDemo = example(
  'Follow a line of text',
  () => <ReadingRailCursor lineHeight={30}><Article /></ReadingRailCursor>
);

export const TimecodeDemo = example(
  'Move across the waveform',
  () => <TimecodeCursor duration={248}><Waveform /></TimecodeCursor>
);

export const ChartProbeDemo = example(
  'Explore daily visits',
  () => <ChartProbeCursor label="Daily visits" values={[21,32,29,51,48,74,62,89,78,99,96,124]} />
);

export const PixelRulerDemo = example(
  'Drag to measure the print',
  () => <PixelRulerCursor><Artwork /></PixelRulerCursor>
);

export const DetailLoupeDemo = example(
  'Move over the print to magnify',
  () => <DetailLoupeCursor src={print} alt="Topographic print" />
);

export const SplitViewDemo = example(
  'Slide to compare finishes',
  () => <SplitViewCursor before={print} after={night} alt="Day and night print finishes" />
);

export const DragStripDemo = example(
  'Drag sideways to explore',
  () => <DragStripCursor>{cards}</DragStripCursor>
);

export const GlassPrismDemo = example(
  'Move to rotate the prism',
  () => <GlassPrismCursor><Artwork /></GlassPrismCursor>
);

export const OrbitDialDemo = example(
  'Move to tilt the rings',
  () => <OrbitDialCursor><Artwork dark /></OrbitDialCursor>
);

export const ContactSheetDemo = example(
  'Hover a project to preview its prints',
  () => <ContactSheetCursor images={images}><Projects /></ContactSheetCursor>
);

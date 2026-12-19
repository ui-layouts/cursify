import { getAllDocs } from '@/lib/docs';
import { siteConfig } from '@/lib/utils';

export const dynamic = 'force-static';

export async function GET() {
  const docs = await getAllDocs();
  const inline = (text: string) => text.replace(/[\[\]\r\n]/g, ' ').trim();
  const text = [
    '# Cursify',
    '',
    '> Open-source React components for animated cursors and interactive background patterns.',
    '',
    '## Documentation',
    '',
    `- [Getting started](${new URL('/get-started', siteConfig.url)}): Installation and setup.`,
    `- [Component gallery](${new URL('/components', siteConfig.url)}): Browse live examples and source code.`,
    `- [Sitemap](${new URL('/sitemap.xml', siteConfig.url)}): Canonical public pages.`,
    '',
    '## Components',
    '',
    ...docs.map(({ slug, content: { metadata } }) =>
      `- [${inline(metadata.title)}](${new URL(`/components/${slug}`, siteConfig.url)}): ${inline(metadata.description)}`
    ),
    '',
  ].join('\n');

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

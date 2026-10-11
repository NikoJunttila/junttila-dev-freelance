import { LANGS, SITE_URL, localePrefix } from '$lib/content';
import type { RequestHandler } from './$types';

const PAGES = ['/', '/nettisivut-kokkola', '/tietosuoja'];

export const prerender = false;

export const GET: RequestHandler = () => {
  const url = (lang: (typeof LANGS)[number], path: string) =>
    SITE_URL + (localePrefix(lang) + (path === '/' ? '' : path) || '/');

  const entries = PAGES.flatMap((path) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, path)}"/>`
      ).join('\n');
      return `  <url>
    <loc>${url(lang, path)}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('fi', path)}"/>
    <changefreq>monthly</changefreq>
    <priority>${path === '/' ? '1.0' : path === '/tietosuoja' ? '0.2' : '0.8'}</priority>
  </url>`;
    })
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'max-age=3600' }
  });
};

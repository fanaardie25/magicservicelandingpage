import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/magicService';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site ? site.toString() : SITE_CONFIG.siteUrl).replace(/\/$/, '');
  const lastMod = new Date().toISOString().split('T')[0];

  // Only indexed public routes are listed; /galeri and /tv are intentionally noindex.
  const urls = [
    {
      loc: `${baseUrl}/`,
      lastmod: lastMod,
      changefreq: 'weekly',
      priority: '1.0',
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

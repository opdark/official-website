import type { APIRoute } from 'astro';
import { locales, href, htmlLang } from '../i18n';

const pages = [
  '/', '/about/', '/arms/', '/arms/digital-world/', '/arms/farms/', '/arms/finance/',
  '/arms/logistics/', '/arms/real-estate/', '/foundation/', '/careers/', '/news/',
  '/contact/', '/privacy/', '/terms/',
  '/arms/digital-world/services/', '/arms/digital-world/platforms/',
  ...['agri-erp', 'pos', 'rentals', 'savings'].map((s) => `/arms/digital-world/platforms/${s}/`),
  '/arms/digital-world/how-we-work/', '/arms/digital-world/who-we-serve/', '/arms/digital-world/start/',
  '/arms/farms/produce/', ...['cabbage', 'ginger', 'bell-pepper', 'poultry'].map((s) => `/arms/farms/produce/${s}/`),
  '/arms/farms/order/', '/arms/farms/buyers/', '/arms/farms/farmers/', '/arms/farms/our-farms/',
];

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).toString();
  const urls = pages.flatMap((p) =>
    locales.map((l) => {
      const alts = locales.map((a) => `<xhtml:link rel="alternate" hreflang="${htmlLang[a]}" href="${abs(href(a, p))}"/>`).join('');
      return `<url><loc>${abs(href(l, p))}</loc>${alts}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};

import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://rajresumebox.online';
const rootDir = process.cwd();

function extractSlugs(filePath, arrayStartMarker) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const startIdx = arrayStartMarker ? raw.indexOf(arrayStartMarker) : 0;
  const content = startIdx >= 0 ? raw.slice(startIdx) : raw;
  const matches = content.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g);
  return Array.from(new Set(Array.from(matches, (m) => m[1])));
}

const categorySlugs = extractSlugs(
  path.join(rootDir, 'src/data/categories.ts'),
  'export const CATEGORIES'
);
const countrySlugs = extractSlugs(
  path.join(rootDir, 'src/data/countries.ts'),
  'export const COUNTRIES'
);
const toolSlugs = extractSlugs(
  path.join(rootDir, 'src/data/tools.ts'),
  'export const TOOLS'
);

const staticRoutes = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/tools', priority: '0.9', changefreq: 'weekly' },
  { loc: '/categories', priority: '0.9', changefreq: 'weekly' },
  { loc: '/countries', priority: '0.8', changefreq: 'monthly' },
  { loc: '/about', priority: '0.6', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.6', changefreq: 'monthly' },
  { loc: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  { loc: '/disclaimer', priority: '0.4', changefreq: 'yearly' },
  { loc: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly' },
];

const urls = [
  ...staticRoutes,
  { loc: '/resume-builder-tools', priority: '0.9', changefreq: 'weekly' },
  { loc: '/resume-builder', priority: '1.0', changefreq: 'weekly' },
  ...countrySlugs.map((slug) => ({
    loc: `/${slug}/resume-builder`,
    priority: '0.9',
    changefreq: 'weekly',
  })),
  ...categorySlugs.map((slug) => ({
    loc: `/category/${slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
  ...countrySlugs.map((slug) => ({
    loc: `/country/${slug}/`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...toolSlugs.map((slug) => ({
    loc: `/tools/${slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
];

const uniqueUrls = Array.from(new Map(urls.map((u) => [u.loc, u])).values());
const today = new Date().toISOString().slice(0, 10);

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map(
    (entry) =>
      `  <url>\n    <loc>${SITE_ORIGIN}${entry.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outPath = path.join(rootDir, 'public/sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(
  `Generated sitemap.xml with ${uniqueUrls.length} URLs (${staticRoutes.length} static, ${categorySlugs.length} categories, ${countrySlugs.length} countries, ${toolSlugs.length} tools).`
);

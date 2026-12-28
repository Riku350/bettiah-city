import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.VITE_SITE_URL || 'https://bettiahcity.in').replace(/\/$/, '');
const TODAY = '2026-12-27';

const staticRoutes = [
  '/',
  '/news',
  '/reporters',
  '/eat-shop',
  '/events',
  '/personalities',
  '/blocks',
  '/panchayats',
  '/villages',
  '/representatives',
  '/hospitals',
  '/hospitals/gmch-bettiah',
  '/administration',
  '/departments',
  '/police',
  '/police/cyber-cell',
  '/helplines',
  '/education',
  '/directory',
  '/tourism',
  '/schemes',
  '/search',
  '/sources',
];

const blockSlugs = [
  'bettiah', 'piprasi', 'nautan', 'bairiya', 'majhaulia', 'bhitaha',
  'lauriya', 'chanpatia', 'mainatand', 'sikta', 'yogapatti', 'narkatiaganj',
  'gaunaha', 'ramnagar', 'bagaha-1', 'bagaha-2', 'thakaraha', 'madhubani',
];

const repSlugs = [
  'sunil-kumar-mp-valmiki-nagar',
  'dr-sanjay-jaiswal-mp-paschim-champaran',
  'surendra-prasad-mla-valmikinagar',
  'nand-kishor-ram-mla-ramnagar',
  'sanjay-kumar-pandey-mla-narkatiaganj',
  'ram-singh-mla-bagaha',
  'vinay-bihari-mla-lauriya',
  'narayan-prasad-mla-nautan',
  'abhishek-ranjan-mla-chanpatia',
  'renu-devi-mla-bettiah',
  'sammridh-varma-mla-sikta',
];

const tourismSlugs = [
  'valmiki-tiger-reserve',
  'valmiki-nagar',
  'bhitiharwa-gandhi-ashram',
  'lauriya-nandangarh',
  'bettiah-raj',
  'saraiya-man-lake',
];

function extractSlugs(relFile) {
  try {
    const content = fs.readFileSync(path.resolve(process.cwd(), relFile), 'utf-8');
    return Array.from(new Set([...content.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])));
  } catch {
    return [];
  }
}

const eduSlugs = extractSlugs('src/data/healthAndEducation.ts').filter((s) => !s.includes('hospital') && !s.includes('gmch') && !s.includes('phc') && !s.includes('chc') && !s.includes('sdh') && !s.includes('rh-') && !s.includes('blood'));
const hospitalSlugs = extractSlugs('src/data/healthAndEducation.ts').filter((s) => s.includes('hospital') || s.includes('gmch') || s.includes('phc') || s.includes('chc') || s.includes('sdh') || s.includes('rh-') || s.includes('blood'));
const extraTourSlugs = extractSlugs('src/data/communityAndPlaces.ts');
const villageSlugs = extractSlugs('src/data/panchayatsAndVillages.ts');

const allUrls = Array.from(
  new Set([
    ...staticRoutes,
    ...blockSlugs.map((s) => `/blocks/${s}`),
    ...repSlugs.map((s) => `/representatives/${s}`),
    ...[...tourismSlugs, ...extraTourSlugs].map((s) => `/tourism/${s}`),
    ...eduSlugs.map((s) => `/education/${s}`),
    ...hospitalSlugs.map((s) => `/hospitals/${s}`),
    ...villageSlugs.filter((s) => s.includes('-')).map((s) => `/villages/${s}`),
  ])
);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${BASE}${u}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${u === '/' ? '1.0' : u.includes('gmch') || u.startsWith('/blocks/') ? '0.9' : '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const outPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf-8');
console.log(`Generated sitemap.xml with ${allUrls.length} URLs at ${outPath}`);

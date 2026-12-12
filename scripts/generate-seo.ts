import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../src/data/siteConfig';
import { CATEGORIES } from '../src/data/categories';
import { getPublishedTools, getToolsByCategorySlug } from '../src/data/tools';
import { getPublishedArticles } from '../src/data/articles';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: number;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildCanonicalUrl(routePath: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  if (routePath === '/' || routePath === '') {
    return `${base}/`;
  }
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${base}${clean.replace(/\/+$/, '')}`;
}

function generateSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const seen = new Set<string>();

  const addEntry = (routePath: string, lastmod: string, changefreq: string, priority: number) => {
    const loc = buildCanonicalUrl(routePath);
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  // 1. Public static pages (homepage, /tools, /categories, /articles, /about, /contact, legal pages)
  for (const page of SITE_CONFIG.publicStaticPages) {
    addEntry(page.path, page.lastmod, page.changefreq, page.priority);
  }

  // 2. All published tool pages
  const publishedTools = getPublishedTools();
  for (const tool of publishedTools) {
    addEntry(`/tools/${tool.slug}`, tool.lastmod, 'monthly', 0.9);
  }

  // 3. All published non-empty category pages
  for (const category of CATEGORIES) {
    if (!category.published) continue;
    const toolsInCategory = getToolsByCategorySlug(category.slug);
    if (toolsInCategory.length === 0) continue; // Exclude empty category pages
    addEntry(`/categories/${category.slug}`, category.lastmod, 'weekly', 0.8);
  }

  // 4. Published articles ONLY (draft entries are automatically excluded)
  const publishedArticles = getPublishedArticles();
  for (const article of publishedArticles) {
    if (article.mainContent.length === 0) continue; // Exclude empty articles
    addEntry(
      `/articles/${article.slug}`,
      article.updatedDate || article.publishedDate || SITE_CONFIG.lastUpdated,
      'monthly',
      0.75
    );
  }

  return entries;
}

function buildSitemapXml(entries: SitemapEntry[]): string {
  const urlNodes = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${escapeXml(e.lastmod)}</lastmod>
    <changefreq>${escapeXml(e.changefreq)}</changefreq>
    <priority>${e.priority.toFixed(2)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

function buildRobotsTxt(): string {
  const sitemapUrl = `${SITE_CONFIG.url.replace(/\/+$/, '')}/sitemap.xml`;
  return `# robots.txt for ${SITE_CONFIG.name}
# Automatically generated during production build

User-agent: *
Allow: /
Disallow: /search
Disallow: /tools?q=
Disallow: /api/
Disallow: /private/
Disallow: /admin/
Disallow: /drafts/

Sitemap: ${sitemapUrl}
`;
}

function main() {
  fs.mkdirSync(publicDir, { recursive: true });

  const entries = generateSitemapEntries();
  const sitemapXml = buildSitemapXml(entries);
  const robotsTxt = buildRobotsTxt();

  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  const robotsPath = path.join(publicDir, 'robots.txt');

  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');

  const publishedToolCount = getPublishedTools().length;
  const publishedArticleCount = getPublishedArticles().length;

  console.log(
    `[RajAutoBox SEO] Generated public/sitemap.xml (${entries.length} canonical URLs: ${publishedToolCount} published tools, ${publishedArticleCount} published articles, drafts excluded) and public/robots.txt.`
  );
}

main();

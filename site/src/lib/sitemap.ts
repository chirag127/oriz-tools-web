export interface SitemapOptions {
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' | '';
  priority?: string;
  lastmod?: string;
}

export interface SitemapResult {
  xml: string;
  count: number;
  invalid: string[];
  duplicates: number;
}

const xmlEscape = (v: string): string =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function buildSitemap(urlText: string, options: SitemapOptions = {}): SitemapResult {
  const seen = new Set<string>();
  const invalid: string[] = [];
  let duplicates = 0;
  for (const raw of urlText.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (!isHttpUrl(line)) {
      invalid.push(line);
      continue;
    }
    if (seen.has(line)) duplicates += 1;
    else seen.add(line);
  }
  const urls = [...seen].slice(0, 50000);
  const priority = options.priority?.trim();
  const body = urls
    .map((u) => {
      const parts = [`    <loc>${xmlEscape(u)}</loc>`];
      if (options.lastmod?.trim()) parts.push(`    <lastmod>${xmlEscape(options.lastmod.trim())}</lastmod>`);
      if (options.changefreq) parts.push(`    <changefreq>${options.changefreq}</changefreq>`);
      if (priority && Number.isFinite(Number(priority))) parts.push(`    <priority>${Number(priority).toFixed(1)}</priority>`);
      return `  <url>\n${parts.join('\n')}\n  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}${body ? '\n' : ''}</urlset>\n`;
  return { xml, count: urls.length, invalid, duplicates };
}

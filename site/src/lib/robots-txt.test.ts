import { describe, expect, it } from 'vitest';
import { buildRobots, splitLines } from './robots-txt';

describe('buildRobots', () => {
  it('writes rules and sitemaps', () => {
    const out = buildRobots({
      rules: [{ userAgent: '*', allow: ['/'], disallow: ['/admin/'], crawlDelay: 5 }],
      sitemaps: ['https://a.com/sitemap.xml'],
    });
    expect(out).toBe('User-agent: *\nAllow: /\nDisallow: /admin/\nCrawl-delay: 5\n\nSitemap: https://a.com/sitemap.xml\n');
  });
  it('emits an empty Disallow when a rule has no paths', () => {
    expect(buildRobots({ rules: [{ userAgent: 'GPTBot', allow: [], disallow: [] }], sitemaps: [] })).toBe('User-agent: GPTBot\nDisallow:\n');
  });
  it('splits lines', () => {
    expect(splitLines('a\r\n\n b \n')).toEqual(['a', 'b']);
  });
});

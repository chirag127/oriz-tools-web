import { describe, expect, it } from 'vitest';
import { buildSitemap, isHttpUrl } from './sitemap';

describe('buildSitemap', () => {
  it('builds xml, dedupes and flags invalid lines', () => {
    const r = buildSitemap('https://a.com/\nhttps://a.com/\nnot a url\nhttps://a.com/b?x=1&y=2', { changefreq: 'weekly', priority: '0.8', lastmod: '2026-01-01' });
    expect(r.count).toBe(2);
    expect(r.duplicates).toBe(1);
    expect(r.invalid).toEqual(['not a url']);
    expect(r.xml).toContain('<loc>https://a.com/b?x=1&amp;y=2</loc>');
    expect(r.xml).toContain('<changefreq>weekly</changefreq>');
    expect(r.xml).toContain('<priority>0.8</priority>');
    expect(r.xml.startsWith('<?xml')).toBe(true);
  });
  it.each(['-1', '2', 'Infinity', 'NaN'])('rejects invalid priority %s without exportable XML', (priority) => {
    const r = buildSitemap('https://example.com/', { priority });
    expect(r.xml).toBe('');
    expect(r.errors).toEqual(['Priority must be a number from 0 to 1.']);
  });
  it.each(['0', '1'])('accepts boundary priority %s', (priority) => {
    const r = buildSitemap('https://example.com/', { priority });
    expect(r.xml).toContain(`<priority>${Number(priority).toFixed(1)}</priority>`);
    expect(r.errors).toEqual([]);
  });
  it.each(['', '  '])('omits blank priority %j', (priority) => {
    const r = buildSitemap('https://example.com/', { priority });
    expect(r.xml).toContain('<loc>https://example.com/</loc>');
    expect(r.xml).not.toContain('<priority>');
    expect(r.errors).toEqual([]);
  });
  it('checks http urls', () => {
    expect(isHttpUrl('ftp://a.com')).toBe(false);
    expect(isHttpUrl('http://a.com')).toBe(true);
  });
});

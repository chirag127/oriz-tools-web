import { describe, expect, it } from 'vitest';
import { buildSchema, parsePairs, schemaScript } from './schema';

describe('buildSchema', () => {
  it('builds an FAQPage', () => {
    const s = buildSchema('FAQPage', { faq: 'Q1? | A1\nQ2? | A2\nbroken' });
    expect((s.mainEntity as unknown[]).length).toBe(2);
  });
  it('builds an Article and drops empty fields', () => {
    const s = buildSchema('Article', { headline: 'H', author: 'Me' });
    expect(s).toEqual({ '@context': 'https://schema.org', '@type': 'Article', headline: 'H', author: { '@type': 'Person', name: 'Me' } });
  });
  it('builds a Product offer', () => {
    const s = buildSchema('Product', { name: 'P', price: '9.99' }) as { offers: { priceCurrency: string } };
    expect(s.offers.priceCurrency).toBe('USD');
  });
  it('builds breadcrumbs with positions', () => {
    const s = buildSchema('BreadcrumbList', { crumbs: 'Home | https://a.com/\nTools | https://a.com/t/' }) as { itemListElement: { position: number }[] };
    expect(s.itemListElement.map((i) => i.position)).toEqual([1, 2]);
  });
  it('parses pairs and escapes script output', () => {
    expect(parsePairs('a | b')).toEqual([['a', 'b']]);
    expect(schemaScript({ a: '</script>' })).not.toContain('</script>"');
  });
});

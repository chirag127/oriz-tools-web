import { describe, expect, it } from 'vitest';
import { buildUtm } from './utm';

describe('buildUtm', () => {
  it('adds utm parameters and keeps existing query', () => {
    const r = buildUtm({ url: 'https://a.com/p?x=1', source: 'News Letter', medium: 'email', campaign: 'Spring Sale' });
    expect(r.errors).toEqual([]);
    expect(r.url).toBe('https://a.com/p?x=1&utm_source=news_letter&utm_medium=email&utm_campaign=spring_sale');
  });
  it('adds https when the scheme is missing', () => {
    expect(buildUtm({ url: 'a.com', source: 's', medium: 'm', campaign: 'c' }).url).toContain('https://a.com/');
  });
  it('reports missing fields', () => {
    const r = buildUtm({ url: '', source: '', medium: 'm', campaign: '' });
    expect(r.url).toBe('');
    expect(r.errors).toHaveLength(3);
  });
});

import { describe, expect, it } from 'vitest';
import { buildMetaTags, escapeAttr } from './meta-tags';

describe('buildMetaTags', () => {
  it('builds title, description and open graph tags', () => {
    const { html, warnings } = buildMetaTags({ title: 'Hello', description: 'A page', url: 'https://a.com/', image: 'https://a.com/i.png' });
    expect(html).toContain('<title>Hello</title>');
    expect(html).toContain('<meta name="description" content="A page">');
    expect(html).toContain('<meta property="og:image" content="https://a.com/i.png">');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">');
    expect(html).toContain('<link rel="canonical" href="https://a.com/">');
    expect(warnings).toEqual([]);
  });
  it('warns on long title and description', () => {
    const { warnings } = buildMetaTags({ title: 'x'.repeat(61), description: 'y'.repeat(161) });
    expect(warnings).toHaveLength(2);
  });
  it('escapes attribute values', () => {
    expect(escapeAttr('a"b<c>&')).toBe('a&quot;b&lt;c&gt;&amp;');
    expect(buildMetaTags({ title: 't', description: 'say "hi"' }).html).toContain('say &quot;hi&quot;');
  });
});

import { describe, expect, it } from 'vitest';
import { ogProblems, parseOgTags } from './og-preview';

const html = `<html><head><title>Fallback</title>
<meta property="og:title" content="My &amp; Page">
<meta property="og:description" content="Desc">
<meta property='og:image' content='https://a.com/i.png'>
<meta name="twitter:card" content="summary">
</head></html>`;

describe('parseOgTags', () => {
  it('reads open graph and twitter tags', () => {
    const og = parseOgTags(html);
    expect(og.title).toBe('My & Page');
    expect(og.image).toBe('https://a.com/i.png');
    expect(og.twitterCard).toBe('summary');
  });
  it.each([
    '<meta property="og:title" content="A > B">',
    "<meta property='og:title' content='A > B'>",
    '<meta content="A > B" property="og:title">',
    "<meta content='A > B' property='og:title'>",
  ])('keeps greater-than signs inside quoted attributes: %s', (tag) => {
    const og = parseOgTags(tag + '<meta property="og:description" content="Next tag">');
    expect(og.title).toBe('A > B');
    expect(og.description).toBe('Next tag');
    expect(ogProblems(og)).not.toContain('Missing og:title.');
  });
  it('falls back to the title tag', () => {
    expect(parseOgTags('<title>Only</title>').title).toBe('Only');
  });
  it('reports problems', () => {
    expect(ogProblems(parseOgTags(html))).toContain('Missing og:url.');
    expect(ogProblems(parseOgTags(''))).toContain('Missing og:title.');
  });
});

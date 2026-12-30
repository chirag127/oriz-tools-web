import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import OgPreview from './OgPreview';

describe('Open Graph preview', () => {
  it('renders sample metadata and the load action without image markup', () => {
    const markup = renderToStaticMarkup(createElement(OgPreview));
    expect(markup).toContain('My page');
    expect(markup).toContain('A short summary of the page.');
    expect(markup).toContain('Image destination: https://oriz.in/pwa-512.png');
    expect(markup).toContain('Load image');
    expect(markup).not.toMatch(/<img\b/i);
    expect(markup).not.toMatch(/<link\b[^>]*\bas="image"/i);
  });
});

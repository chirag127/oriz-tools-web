// Build-output check for the shared kit shell (owner decisions 2026-12-20). Run `pnpm build` first.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { toolHref, webTools } from './data/tools';

const out = fileURLToPath(new URL('../out/', import.meta.url));
const page = (path: string): string => {
  const file = join(out, path, 'index.html');
  if (!existsSync(file)) throw new Error(`Missing ${file}. Run pnpm build before pnpm test.`);
  return readFileSync(file, 'utf8');
};
const part = (html: string, re: RegExp): string => {
  const m = html.match(re);
  if (!m) throw new Error(`No match for ${re}`);
  return m[0];
};
const headerOf = (html: string) => part(html, /<header data-oriz-header[\s\S]*?<\/header>/);
const sidebarOf = (html: string) => part(html, /<nav aria-label="Sidebar"[\s\S]*?<\/nav>/);
const footerOf = (html: string) => part(html, /<footer[\s\S]*?<\/footer>/);

const pages = ['tools/web', ...webTools.map((t) => `tools/web/${t.slug}`)];

describe.each(pages)('%s uses the kit shell', (path) => {
  const html = page(path);

  it('header: kit ghost nav, no pills, nothing sticky, no duplicate nav labels', () => {
    const header = headerOf(html);
    expect(header).not.toContain('rounded-full');
    expect(header).not.toContain('sticky');
    expect(header).toContain('rounded-[0.5rem]');
    const nav = part(header, /<nav aria-label="Sections"[\s\S]*?<\/ul>/);
    const labels = [...nav.matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map((m) => m[1]?.trim().toLowerCase());
    expect(labels.length).toBeGreaterThan(0);
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels).not.toContain('tools');
  });

  it('sidebar: kit sidebar with every web tool, current page marked', () => {
    const sidebar = sidebarOf(html);
    expect(sidebar).toContain('w-56 shrink-0 border-r');
    expect(sidebar).not.toContain('sticky');
    for (const t of webTools) expect(sidebar).toContain(`href="${toolHref(t.slug)}"`);
    expect(sidebar).toMatch(new RegExp(`href="/${path}/" aria-current="page"`));
  });

  it('footer: kit footer, AGPL-3.0-or-later, Cookies link, no MIT', () => {
    const footer = footerOf(html);
    expect(footer).toContain('AGPL-3.0-or-later');
    expect(footer).toContain('href="/legal/cookies/"');
    expect(footer).toMatch(/>Cookies</);
    expect(footer).not.toMatch(/Cookie policy/);
    expect(html).not.toMatch(/\bMIT\b/);
  });

  it('link grids use kit LinkCard only', () => {
    expect(html).not.toContain('rounded-lg border p-4 transition-colors hover:bg-muted');
    expect(html).toContain('group/card');
  });
});

describe('home page', () => {
  it('shows one kit LinkCard with a description for every tool', () => {
    const html = page('tools/web');
    expect(html.match(/class="group\/card /g)?.length).toBe(webTools.length);
    expect(html.match(/data-oriz-card-description/g)?.length).toBe(webTools.length);
  });
});

describe('site CSS', () => {
  it('generates the kit shell classes (shell.css import)', () => {
    const dir = join(out, 'tools/web/_astro');
    const css = readdirSync(dir)
      .filter((f) => f.endsWith('.css'))
      .map((f) => readFileSync(join(dir, f), 'utf8'))
      .join('\n');
    expect(css).toContain('.rounded-\\[0\\.5rem\\]');
    expect(css).toContain('.w-56');
    expect(css).toMatch(/\.group\\\/card/);
  });
});

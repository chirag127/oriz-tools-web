// Run after the Web leaf's production build: node --test src/components/OgPreview.browser.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { once } from 'node:events';
import { test } from 'node:test';
import { chromium } from '../../../../../../../site/node_modules/playwright/index.mjs';

const out = resolve(import.meta.dirname, '../../out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aN0AAAAASUVORK5CYII=', 'base64');
const first = 'https://images.example.invalid/first.png';
const second = 'https://images.example.invalid/second.png';
const html = (image, title = 'Preview title') => `<title>${title}</title><meta property="og:description" content="Preview description"><meta property="og:image" content="${image}">`;

test('built Open Graph preview loads only an explicitly approved image', { timeout: 30000 }, async () => {
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = resolve(out, `.${path.endsWith('/') ? `${path}index.html` : path}`);
    if (!file.startsWith(out + sep)) { res.writeHead(403).end(); return; }
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch();
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const images = [];
    await context.route('**/*', async (route) => {
      const request = route.request();
      const url = request.url();
      if (request.resourceType() === 'image') images.push({ url, headers: request.headers() });
      if (url === first || url === second) {
        await route.fulfill({ status: 200, contentType: 'image/png', body: png });
      } else if (url.startsWith(origin + '/')) {
        await route.continue();
      } else {
        await route.abort();
      }
    });
    const page = await context.newPage();
    await page.goto(`${origin}/tools/web/og-preview/`, { waitUntil: 'networkidle' });
    const region = page.getByRole('region', { name: 'Open Graph preview tool' });
    await region.locator('astro-island[component-export="default"]:not([ssr])').waitFor();
    const input = page.getByLabel('Paste the head HTML of your page');
    const load = region.getByRole('button', { name: 'Load image' });
    assert.match(await page.locator('[data-oriz-privacy]').innerText(), /parsed in your browser.*only when you choose Load image.*without a referrer.*cookies.*Redirects/i);
    assert.match(await region.innerText(), /My page/);
    assert.match(await region.innerText(), /All key tags are present/);
    assert.deepEqual(images, [], 'sample must not make an image request');

    await input.fill(html('/relative.png'));
    assert.match(await region.innerText(), /Enter an absolute HTTP or HTTPS image URL/);
    assert.equal(await load.count(), 0);
    await input.fill(html(first));
    assert.match(await region.innerText(), /Preview title/);
    assert.match(await region.innerText(), /Preview description/);
    assert.match(await region.innerText(), /Missing og:title/);
    assert.match(await region.innerText(), /Image destination: https:\/\/images\.example\.invalid\/first\.png/);
    assert.deepEqual(images, [], 'pasting must not make an image request');

    await load.click();
    const preview = region.getByRole('img', { name: 'Share preview' });
    await preview.waitFor();
    await page.waitForFunction(() => {
      const image = document.querySelector('img[alt="Share preview"]');
      return image && image.complete && image.naturalWidth > 0;
    });
    assert.deepEqual(images.map((request) => request.url), [first]);
    assert.ok(!images[0].headers.referer, 'image request must not send Referer');
    await input.fill(html(first, 'Edited title'));
    assert.equal(await preview.count(), 1, 'editing metadata retains the same image grant');
    assert.equal(images.length, 1);

    await input.fill(html(second));
    assert.equal(await preview.count(), 0);
    assert.equal(await load.count(), 1);
    assert.equal(images.length, 1, 'changing the URL must not load the new image');
    await input.fill(html(first));
    assert.equal(await preview.count(), 0, 'returning to the previous URL must not restore its grant');
    assert.equal(await load.count(), 1);
    await input.fill(html(second));
    await load.click();
    await preview.waitFor();
    await page.waitForFunction(() => {
      const image = document.querySelector('img[alt="Share preview"]');
      return image && image.complete && image.naturalWidth > 0;
    });
    assert.deepEqual(images.map((request) => request.url), [first, second]);
    assert.ok(!images[1].headers.referer);

    for (const invalid of ['/relative.png', 'javascript:alert(1)', 'data:image/svg+xml,%3Csvg%20onload=alert(1)%3E', 'file:///tmp/image.png']) {
      await input.fill(html(invalid));
      assert.match(await region.innerText(), /Enter an absolute HTTP or HTTPS image URL/);
      assert.equal(await load.count(), 0, `${invalid} must not offer an image load`);
      assert.equal(await preview.count(), 0);
      assert.equal(images.length, 2);
    }
    await context.close();
  } finally {
    if (browser) await browser.close();
    await new Promise((done, reject) => server.close((error) => error ? reject(error) : done()));
  }
});

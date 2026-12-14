import { Input } from '@chirag127/oriz-shell/ui/input';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { AI_BOTS, buildRobots, splitLines } from '../lib/robots-txt';
import { Code, CopyButton, DownloadButton, Field } from './ui';

export default function RobotsTxt() {
  const [allow, setAllow] = useState('/');
  const [disallow, setDisallow] = useState('/admin/\n/private/');
  const [sitemaps, setSitemaps] = useState('');
  const [delay, setDelay] = useState('');
  const [blockAi, setBlockAi] = useState(false);
  const text = useMemo(
    () =>
      buildRobots({
        rules: [
          { userAgent: '*', allow: splitLines(allow), disallow: splitLines(disallow), crawlDelay: delay ? Number(delay) : undefined },
          ...(blockAi ? AI_BOTS.map((b) => ({ userAgent: b, allow: [], disallow: ['/'] })) : []),
        ],
        sitemaps: splitLines(sitemaps),
      }),
    [allow, disallow, sitemaps, delay, blockAi],
  );
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Allow paths (one per line)" id="rb-allow"><Textarea id="rb-allow" value={allow} onChange={(e) => setAllow(e.target.value)} /></Field>
        <Field label="Disallow paths (one per line)" id="rb-dis"><Textarea id="rb-dis" value={disallow} onChange={(e) => setDisallow(e.target.value)} /></Field>
        <Field label="Sitemap URLs (one per line)" id="rb-sm"><Textarea id="rb-sm" value={sitemaps} onChange={(e) => setSitemaps(e.target.value)} placeholder="https://example.com/sitemap.xml" /></Field>
        <Field label="Crawl delay in seconds (optional)" id="rb-delay"><Input id="rb-delay" type="number" min={0} value={delay} onChange={(e) => setDelay(e.target.value)} /></Field>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={blockAi} onChange={(e) => setBlockAi(e.target.checked)} />
          Block common AI crawlers ({AI_BOTS.join(', ')})
        </label>
      </div>
      <div className="space-y-3" aria-live="polite">
        <Code text={text} label="Generated robots.txt" />
        <div className="flex gap-2">
          <CopyButton text={text} />
          <DownloadButton text={text} filename="robots.txt" />
        </div>
      </div>
    </div>
  );
}

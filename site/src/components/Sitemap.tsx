import { Input } from '@chirag127/oriz-shell/ui/input';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { buildSitemap, type SitemapOptions } from '../lib/sitemap';
import { Code, CopyButton, DownloadButton, Field, Warnings } from './ui';

export default function Sitemap() {
  const [urls, setUrls] = useState('https://example.com/\nhttps://example.com/about/');
  const [changefreq, setChangefreq] = useState<NonNullable<SitemapOptions['changefreq']>>('');
  const [priority, setPriority] = useState('');
  const [lastmod, setLastmod] = useState('');
  const r = useMemo(() => buildSitemap(urls, { changefreq, priority, lastmod }), [urls, changefreq, priority, lastmod]);
  const notes = [
    ...r.errors,
    ...(r.invalid.length ? [`Skipped ${r.invalid.length} line(s) that are not http or https URLs.`] : []),
    ...(r.duplicates ? [`Removed ${r.duplicates} duplicate URL(s).`] : []),
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="URLs (one per line)" id="sm-urls"><Textarea id="sm-urls" className="min-h-48 font-mono text-xs" value={urls} onChange={(e) => setUrls(e.target.value)} /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Change frequency" id="sm-cf">
            <NativeSelect id="sm-cf" className="w-full" value={changefreq} onChange={(e) => setChangefreq(e.target.value as typeof changefreq)}>
              {['', 'always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].map((o) => (
                <NativeSelectOption key={o} value={o}>{o || 'Not set'}</NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Field label="Priority (0 to 1)" id="sm-pr"><Input id="sm-pr" type="number" min={0} max={1} step={0.1} value={priority} onChange={(e) => setPriority(e.target.value)} /></Field>
          <Field label="Last modified" id="sm-lm"><Input id="sm-lm" type="date" value={lastmod} onChange={(e) => setLastmod(e.target.value)} /></Field>
        </div>
      </div>
      <div className="space-y-3" aria-live="polite">
        <p className="text-sm text-muted-foreground">{r.count} URL(s) in the sitemap.</p>
        <Warnings items={notes} />
        <Code text={r.xml} label="Generated sitemap.xml" />
        <div className="flex gap-2">
          <CopyButton text={r.xml} />
          <DownloadButton text={r.xml} filename="sitemap.xml" type="application/xml" />
        </div>
      </div>
    </div>
  );
}

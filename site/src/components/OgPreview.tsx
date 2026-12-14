import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { ogProblems, parseOgTags } from '../lib/og-preview';
import { Field, Warnings } from './ui';

const SAMPLE = `<title>My page</title>
<meta property="og:title" content="My page">
<meta property="og:description" content="A short summary of the page.">
<meta property="og:image" content="https://example.com/share.png">
<meta property="og:url" content="https://example.com/">
<meta name="twitter:card" content="summary_large_image">`;

export default function OgPreview() {
  const [html, setHtml] = useState(SAMPLE);
  const og = useMemo(() => parseOgTags(html), [html]);
  const problems = useMemo(() => ogProblems(og), [og]);
  let host = '';
  try {
    host = og.url ? new URL(og.url).hostname : '';
  } catch {
    host = '';
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Field label="Paste the head HTML of your page" id="og-html">
        <Textarea id="og-html" className="min-h-64 font-mono text-xs" value={html} onChange={(e) => setHtml(e.target.value)} />
      </Field>
      <div className="space-y-3" aria-live="polite">
        <div className="overflow-hidden rounded-lg border bg-background">
          {og.image ? (
            <img src={og.image} alt="Share preview" className="aspect-[1.91/1] w-full bg-muted object-cover" />
          ) : (
            <div className="grid aspect-[1.91/1] w-full place-items-center bg-muted text-sm text-muted-foreground">No image</div>
          )}
          <div className="space-y-1 p-3">
            <p className="text-xs uppercase text-muted-foreground">{host || og.siteName || 'example.com'}</p>
            <p className="font-semibold">{og.title || 'No title'}</p>
            <p className="text-sm text-muted-foreground">{og.description || 'No description'}</p>
          </div>
        </div>
        {problems.length === 0 ? <p role="status" className="text-sm">All key tags are present.</p> : <Warnings items={problems} />}
      </div>
    </div>
  );
}

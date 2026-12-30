import { Button } from '@chirag127/oriz-ui/button';
import { Textarea } from '@chirag127/oriz-ui/textarea';
import { useMemo, useState } from 'react';
import { ogProblems, parseOgTags } from '../lib/og-preview';
import { Field, Warnings } from './ui';

const SAMPLE = `<title>My page</title>
<meta property="og:title" content="My page">
<meta property="og:description" content="A short summary of the page.">
<meta property="og:image" content="https://oriz.in/pwa-512.png">
<meta property="og:url" content="https://example.com/">
<meta name="twitter:card" content="summary_large_image">`;

function imageDestination(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

export default function OgPreview() {
  const [html, setHtml] = useState(SAMPLE);
  const [approvedImage, setApprovedImage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const og = useMemo(() => parseOgTags(html), [html]);
  const destination = imageDestination(og.image);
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
        <Textarea id="og-html" className="min-h-64 font-mono text-xs" value={html} onChange={(e) => {
          const nextHtml = e.target.value;
          if (imageDestination(parseOgTags(nextHtml).image) !== destination) {
            setApprovedImage(null);
            setImageFailed(false);
          }
          setHtml(nextHtml);
        }} />
      </Field>
      <div className="space-y-3" aria-live="polite">
        <div className="overflow-hidden rounded-lg border bg-background">
          {destination && approvedImage === destination && !imageFailed ? (
            <img src={destination} referrerPolicy="no-referrer" alt="Share preview" onError={() => setImageFailed(true)} className="aspect-[1.91/1] w-full bg-muted object-cover" />
          ) : (
            <div className="grid aspect-[1.91/1] w-full place-items-center bg-muted p-3 text-center text-sm text-muted-foreground">
              {imageFailed ? 'Image could not be loaded.' : og.image ? 'Image not loaded' : 'No image'}
            </div>
          )}
          <div className="space-y-1 p-3">
            <p className="text-xs uppercase text-muted-foreground">{host || og.siteName || 'example.com'}</p>
            <p className="font-semibold">{og.title || 'No title'}</p>
            <p className="text-sm text-muted-foreground">{og.description || 'No description'}</p>
          </div>
        </div>
        {og.image && (
          <div className="space-y-2 text-sm">
            <p className="break-all">Image destination: {destination || og.image}</p>
            {destination ? (
              <>
                <p>Loading requests this address without a referrer. The server may receive applicable cookies; redirects may contact other addresses.</p>
                {approvedImage !== destination || imageFailed ? (
                  <Button type="button" variant="outline" size="sm" onClick={() => {
                    setImageFailed(false);
                    setApprovedImage(destination);
                  }}>{imageFailed ? 'Retry image' : 'Load image'}</Button>
                ) : null}
              </>
            ) : <p role="status">Enter an absolute HTTP or HTTPS image URL to load it.</p>}
          </div>
        )}
        {problems.length === 0 ? <p role="status" className="text-sm">All key tags are present.</p> : <Warnings items={problems} />}
      </div>
    </div>
  );
}

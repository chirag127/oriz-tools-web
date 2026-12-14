import { Input } from '@chirag127/oriz-shell/ui/input';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { buildMetaTags } from '../lib/meta-tags';
import { Code, CopyButton, Field, Warnings } from './ui';

export default function MetaTags() {
  const [v, setV] = useState({ title: '', description: '', url: '', image: '', siteName: '', author: '', keywords: '', themeColor: '', twitterHandle: '' });
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  const out = useMemo(() => buildMetaTags(v), [v]);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Page title" id="mt-title" hint={`${v.title.length} characters. Aim for 60 or fewer.`}>
          <Input id="mt-title" value={v.title} onChange={set('title')} />
        </Field>
        <Field label="Description" id="mt-desc" hint={`${v.description.length} characters. Aim for 160 or fewer.`}>
          <Textarea id="mt-desc" value={v.description} onChange={set('description')} />
        </Field>
        <Field label="Page URL (canonical)" id="mt-url"><Input id="mt-url" type="url" value={v.url} onChange={set('url')} placeholder="https://example.com/page/" /></Field>
        <Field label="Share image URL" id="mt-img"><Input id="mt-img" type="url" value={v.image} onChange={set('image')} placeholder="https://example.com/share.png" /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Site name" id="mt-site"><Input id="mt-site" value={v.siteName} onChange={set('siteName')} /></Field>
          <Field label="Author" id="mt-author"><Input id="mt-author" value={v.author} onChange={set('author')} /></Field>
          <Field label="Keywords" id="mt-kw"><Input id="mt-kw" value={v.keywords} onChange={set('keywords')} /></Field>
          <Field label="X handle" id="mt-tw"><Input id="mt-tw" value={v.twitterHandle} onChange={set('twitterHandle')} placeholder="@name" /></Field>
        </div>
      </div>
      <div className="space-y-3" aria-live="polite">
        <Warnings items={out.warnings} />
        <Code text={out.html} label="Generated meta tags" />
        <CopyButton text={out.html} label="Copy tags" />
      </div>
    </div>
  );
}

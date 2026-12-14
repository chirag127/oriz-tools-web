import { Input } from '@chirag127/oriz-shell/ui/input';
import { useMemo, useState } from 'react';
import { buildUtm } from '../lib/utm';
import { Code, CopyButton, Field, Warnings } from './ui';

export default function Utm() {
  const [v, setV] = useState({ url: '', source: '', medium: '', campaign: '', term: '', content: '', id: '' });
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  const r = useMemo(() => buildUtm(v), [v]);
  const started = Object.values(v).some(Boolean);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label="Page URL" id="utm-url"><Input id="utm-url" value={v.url} onChange={set('url')} placeholder="https://example.com/page/" /></Field>
        <Field label="Source" id="utm-source" hint="Where the traffic comes from, such as newsletter or x."><Input id="utm-source" value={v.source} onChange={set('source')} /></Field>
        <Field label="Medium" id="utm-medium" hint="The channel type, such as email or cpc."><Input id="utm-medium" value={v.medium} onChange={set('medium')} /></Field>
        <Field label="Campaign" id="utm-campaign"><Input id="utm-campaign" value={v.campaign} onChange={set('campaign')} /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Term (optional)" id="utm-term"><Input id="utm-term" value={v.term} onChange={set('term')} /></Field>
          <Field label="Content (optional)" id="utm-content"><Input id="utm-content" value={v.content} onChange={set('content')} /></Field>
          <Field label="Id (optional)" id="utm-id"><Input id="utm-id" value={v.id} onChange={set('id')} /></Field>
        </div>
      </div>
      <div className="space-y-3" aria-live="polite">
        {started && <Warnings items={r.errors} />}
        <Code text={r.url} label="Tagged URL" />
        <CopyButton text={r.url} label="Copy link" />
      </div>
    </div>
  );
}

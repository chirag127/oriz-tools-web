import { Button } from '@chirag127/oriz-shell/ui/button';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { CheckIcon, CopyIcon, DownloadIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';

export function Field({ label, id, hint, children }: { label: string; id: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      {done ? 'Copied' : label}
    </Button>
  );
}

export function DownloadButton({ text, filename, type = 'text/plain' }: { text: string; filename: string; type?: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={!text}
      onClick={() => {
        const url = URL.createObjectURL(new Blob([text], { type }));
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      }}
    >
      <DownloadIcon aria-hidden="true" />
      Download
    </Button>
  );
}

export function Code({ text, label }: { text: string; label: string }) {
  return (
    <pre role="region" tabIndex={0} aria-label={label} className="max-h-96 overflow-auto rounded-md border bg-muted p-3 font-mono text-xs whitespace-pre-wrap break-all">
      {text || ' '}
    </pre>
  );
}

export function Warnings({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div role="status" className="rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm">
      <ul className="space-y-1">
        {items.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </div>
  );
}

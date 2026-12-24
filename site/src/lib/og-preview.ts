export interface OgData {
  title: string;
  description: string;
  image: string;
  url: string;
  siteName: string;
  type: string;
  twitterCard: string;
  tags: Record<string, string>;
}

const decode = (v: string): string =>
  v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    out[(m[1] ?? '').toLowerCase()] = decode(m[2] ?? m[3] ?? '');
  }
  return out;
}

export function parseOgTags(html: string): OgData {
  const tags: Record<string, string> = {};
  for (const m of html.matchAll(/<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    const a = attrs(m[0]);
    const key = a.property ?? a.name;
    if (key && a.content !== undefined && !(key in tags)) tags[key.toLowerCase()] = a.content;
  }
  const titleTag = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1];
  return {
    title: tags['og:title'] ?? tags['twitter:title'] ?? (titleTag ? decode(titleTag.trim()) : ''),
    description: tags['og:description'] ?? tags['twitter:description'] ?? tags.description ?? '',
    image: tags['og:image'] ?? tags['twitter:image'] ?? '',
    url: tags['og:url'] ?? '',
    siteName: tags['og:site_name'] ?? '',
    type: tags['og:type'] ?? '',
    twitterCard: tags['twitter:card'] ?? '',
    tags,
  };
}

export function ogProblems(og: OgData): string[] {
  const out: string[] = [];
  if (!og.tags['og:title']) out.push('Missing og:title.');
  if (!og.tags['og:description']) out.push('Missing og:description.');
  if (!og.tags['og:image']) out.push('Missing og:image. Shared links will show no picture.');
  else if (!/^https?:\/\//i.test(og.image)) out.push('og:image should be an absolute URL.');
  if (!og.tags['og:url']) out.push('Missing og:url.');
  if (!og.twitterCard) out.push('Missing twitter:card.');
  if (og.title.length > 70) out.push('Title is longer than 70 characters and may be cut.');
  return out;
}

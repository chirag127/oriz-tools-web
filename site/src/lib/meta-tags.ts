export interface MetaInput {
  title: string;
  description: string;
  url?: string;
  image?: string;
  siteName?: string;
  author?: string;
  keywords?: string;
  themeColor?: string;
  robots?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  twitterHandle?: string;
}

export const escapeAttr = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export interface MetaResult {
  html: string;
  warnings: string[];
}

export function buildMetaTags(input: MetaInput): MetaResult {
  const warnings: string[] = [];
  const title = input.title.trim();
  const description = input.description.trim();
  if (!title) warnings.push('Add a title.');
  else if (title.length > 60) warnings.push(`Title is ${title.length} characters. Search results cut it near 60.`);
  if (!description) warnings.push('Add a description.');
  else if (description.length > 160) warnings.push(`Description is ${description.length} characters. Search results cut it near 160.`);
  const lines: string[] = ['<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">'];
  const meta = (name: string, content: string | undefined, attr: 'name' | 'property' = 'name') => {
    if (content?.trim()) lines.push(`<meta ${attr}="${name}" content="${escapeAttr(content.trim())}">`);
  };
  if (title) lines.push(`<title>${title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`);
  meta('description', description);
  meta('keywords', input.keywords);
  meta('author', input.author);
  meta('robots', input.robots);
  meta('theme-color', input.themeColor);
  if (input.url?.trim()) lines.push(`<link rel="canonical" href="${escapeAttr(input.url.trim())}">`);
  meta('og:type', 'website', 'property');
  meta('og:title', title, 'property');
  meta('og:description', description, 'property');
  meta('og:url', input.url, 'property');
  meta('og:image', input.image, 'property');
  meta('og:site_name', input.siteName, 'property');
  meta('twitter:card', input.twitterCard ?? (input.image?.trim() ? 'summary_large_image' : 'summary'));
  meta('twitter:title', title);
  meta('twitter:description', description);
  meta('twitter:image', input.image);
  meta('twitter:site', input.twitterHandle);
  return { html: lines.join('\n'), warnings };
}

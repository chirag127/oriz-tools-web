export interface RobotsRule {
  userAgent: string;
  allow: string[];
  disallow: string[];
  crawlDelay?: number;
}

export interface RobotsInput {
  rules: RobotsRule[];
  sitemaps: string[];
  host?: string;
}

export const AI_BOTS = ['GPTBot', 'ChatGPT-User', 'CCBot', 'ClaudeBot', 'Google-Extended', 'PerplexityBot'] as const;

export function buildRobots(input: RobotsInput): string {
  const blocks = input.rules.map((rule) => {
    const lines = [`User-agent: ${rule.userAgent.trim() || '*'}`];
    for (const p of rule.allow) if (p.trim()) lines.push(`Allow: ${p.trim()}`);
    for (const p of rule.disallow) if (p.trim()) lines.push(`Disallow: ${p.trim()}`);
    if (rule.allow.every((p) => !p.trim()) && rule.disallow.every((p) => !p.trim())) lines.push('Disallow:');
    if (rule.crawlDelay !== undefined && rule.crawlDelay > 0) lines.push(`Crawl-delay: ${rule.crawlDelay}`);
    return lines.join('\n');
  });
  const tail: string[] = [];
  if (input.host?.trim()) tail.push(`Host: ${input.host.trim()}`);
  for (const s of input.sitemaps) if (s.trim()) tail.push(`Sitemap: ${s.trim()}`);
  return `${[...blocks, tail.join('\n')].filter(Boolean).join('\n\n')}\n`;
}

export function splitLines(text: string): string[] {
  return text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

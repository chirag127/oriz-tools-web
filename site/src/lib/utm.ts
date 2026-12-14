export interface UtmInput {
  url: string;
  source: string;
  medium: string;
  campaign: string;
  term?: string;
  content?: string;
  id?: string;
}

export interface UtmResult {
  url: string;
  errors: string[];
}

export const normalizeUtm = (v: string): string => v.trim().toLowerCase().replace(/\s+/g, '_');

export function buildUtm(input: UtmInput): UtmResult {
  const errors: string[] = [];
  let base: URL | undefined;
  const raw = input.url.trim();
  if (!raw) errors.push('Enter the page URL.');
  else {
    try {
      base = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
      if (base.protocol !== 'http:' && base.protocol !== 'https:') {
        errors.push('Use an http or https URL.');
        base = undefined;
      }
    } catch {
      errors.push('That URL is not valid.');
    }
  }
  if (!input.source.trim()) errors.push('Source is required.');
  if (!input.medium.trim()) errors.push('Medium is required.');
  if (!input.campaign.trim()) errors.push('Campaign is required.');
  if (!base || errors.length > 0) return { url: '', errors };
  const pairs: [string, string | undefined][] = [
    ['utm_source', input.source],
    ['utm_medium', input.medium],
    ['utm_campaign', input.campaign],
    ['utm_term', input.term],
    ['utm_content', input.content],
    ['utm_id', input.id],
  ];
  for (const [key, value] of pairs) {
    if (value?.trim()) base.searchParams.set(key, normalizeUtm(value));
  }
  return { url: base.toString(), errors };
}

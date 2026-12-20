import type { IconComponent, LinkCardItem } from '@chirag127/oriz-shell/react';
import { BotIcon, BracesIcon, Link2Icon, NetworkIcon, Share2Icon, TagsIcon } from 'lucide-react';
import { toolHref, type WebTool } from './tools';

const icons: Record<string, IconComponent> = {
  'meta-tags': TagsIcon,
  'og-preview': Share2Icon,
  'robots-txt': BotIcon,
  sitemap: NetworkIcon,
  utm: Link2Icon,
  schema: BracesIcon,
};

/** Kit LinkCard items for a list of web tools: title, one-line description, icon, arrow. */
export const toolCards = (tools: readonly WebTool[]): LinkCardItem[] =>
  tools.map((t) => ({
    title: t.name,
    href: toolHref(t.slug),
    description: t.tagline,
    icon: icons[t.slug],
    arrow: true,
  }));

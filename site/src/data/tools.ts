export interface WebTool {
  slug: string;
  name: string;
  tagline: string;
  title: string;
  description: string;
}

export const webTools: readonly WebTool[] = [
  {
    slug: 'meta-tags',
    name: 'Meta tag generator',
    tagline: 'Write title, description, Open Graph and Twitter tags for a page.',
    title: 'Meta Tag Generator: Title, Description, Open Graph and Twitter Tags',
    description: 'Free meta tag generator. Build SEO title, description, canonical, Open Graph and Twitter card tags. Runs in your browser.',
  },
  {
    slug: 'og-preview',
    name: 'Open Graph preview',
    tagline: 'Paste your page head and see how the link looks when shared.',
    title: 'Open Graph Preview: See How Your Link Looks When Shared',
    description: 'Free Open Graph preview. Paste HTML meta tags and see the share card for Facebook, LinkedIn and X. Runs in your browser.',
  },
  {
    slug: 'robots-txt',
    name: 'robots.txt generator',
    tagline: 'Build a robots.txt file with allow rules, disallow rules and sitemaps.',
    title: 'robots.txt Generator: Allow, Disallow and Sitemap Rules',
    description: 'Free robots.txt generator. Set rules per crawler, block AI bots and add sitemap links. Runs in your browser.',
  },
  {
    slug: 'sitemap',
    name: 'Sitemap generator',
    tagline: 'Turn a list of URLs into a valid sitemap.xml file.',
    title: 'Sitemap Generator: Make sitemap.xml From a URL List',
    description: 'Free sitemap generator. Paste a list of URLs and download a valid sitemap.xml. Runs in your browser.',
  },
  {
    slug: 'utm',
    name: 'UTM builder',
    tagline: 'Add campaign tracking parameters to any link.',
    title: 'UTM Builder: Campaign URL Builder for Google Analytics',
    description: 'Free UTM builder. Add utm_source, utm_medium and utm_campaign to a link in one click. Runs in your browser.',
  },
  {
    slug: 'schema',
    name: 'Schema JSON-LD generator',
    tagline: 'Create structured data for articles, FAQs, products and more.',
    title: 'Schema JSON-LD Generator: Article, FAQ, Product and More',
    description: 'Free schema markup generator. Build JSON-LD for Article, FAQPage, Organization, Product, LocalBusiness and breadcrumbs. Runs in your browser.',
  },
];

export const toolHref = (slug: string): string => `/tools/web/${slug}/`;

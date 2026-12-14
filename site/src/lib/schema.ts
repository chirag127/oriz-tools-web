export type SchemaType = 'Article' | 'FAQPage' | 'Organization' | 'Product' | 'LocalBusiness' | 'BreadcrumbList';

export const SCHEMA_TYPES: readonly { value: SchemaType; label: string }[] = [
  { value: 'Article', label: 'Article' },
  { value: 'FAQPage', label: 'FAQ page' },
  { value: 'Organization', label: 'Organization' },
  { value: 'Product', label: 'Product' },
  { value: 'LocalBusiness', label: 'Local business' },
  { value: 'BreadcrumbList', label: 'Breadcrumbs' },
];

export type SchemaFields = Record<string, string>;

const clean = (o: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));

/** Lines of "Question | Answer" or "Name | URL" pairs. */
export function parsePairs(text: string): [string, string][] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const i = l.indexOf('|');
      return i < 0 ? ([l, ''] as [string, string]) : ([l.slice(0, i).trim(), l.slice(i + 1).trim()] as [string, string]);
    });
}

export function buildSchema(type: SchemaType, f: SchemaFields): Record<string, unknown> {
  const ctx = { '@context': 'https://schema.org', '@type': type };
  switch (type) {
    case 'Article':
      return clean({
        ...ctx,
        headline: f.headline,
        description: f.description,
        image: f.image,
        author: f.author ? { '@type': 'Person', name: f.author } : undefined,
        publisher: f.publisher ? { '@type': 'Organization', name: f.publisher } : undefined,
        datePublished: f.datePublished,
        dateModified: f.dateModified,
        mainEntityOfPage: f.url ? { '@type': 'WebPage', '@id': f.url } : undefined,
      });
    case 'FAQPage':
      return {
        ...ctx,
        mainEntity: parsePairs(f.faq ?? '')
          .filter(([q, a]) => q && a)
          .map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      };
    case 'Organization':
      return clean({
        ...ctx,
        name: f.name,
        url: f.url,
        logo: f.logo,
        sameAs: f.sameAs ? f.sameAs.split(/\r?\n/).map((s) => s.trim()).filter(Boolean) : undefined,
      });
    case 'Product':
      return clean({
        ...ctx,
        name: f.name,
        description: f.description,
        image: f.image,
        sku: f.sku,
        brand: f.brand ? { '@type': 'Brand', name: f.brand } : undefined,
        offers: f.price
          ? clean({
              '@type': 'Offer',
              price: f.price,
              priceCurrency: f.currency || 'USD',
              availability: 'https://schema.org/InStock',
              url: f.url,
            })
          : undefined,
      });
    case 'LocalBusiness':
      return clean({
        ...ctx,
        name: f.name,
        url: f.url,
        telephone: f.telephone,
        image: f.image,
        address: f.street
          ? clean({
              '@type': 'PostalAddress',
              streetAddress: f.street,
              addressLocality: f.city,
              addressRegion: f.region,
              postalCode: f.postalCode,
              addressCountry: f.country,
            })
          : undefined,
        openingHours: f.openingHours,
      });
    case 'BreadcrumbList':
      return {
        ...ctx,
        itemListElement: parsePairs(f.crumbs ?? '').map(([name, item], i) => clean({ '@type': 'ListItem', position: i + 1, name, item })),
      };
  }
}

export const schemaScript = (data: Record<string, unknown>): string =>
  `<script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, '\\u003c')}\n</script>`;

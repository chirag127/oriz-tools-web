# oriz-tools-web

SEO and web tools for ORIZ. Every tool runs in your browser. Nothing is uploaded.

Tools at `/tools/web/<tool>/`:

- meta-tags: meta tag generator
- og-preview: Open Graph preview
- robots-txt: robots.txt generator
- sitemap: sitemap.xml generator from a URL list; priority must be blank or from 0 to 1, otherwise copying and downloading stay disabled
- utm: UTM builder
- schema: schema JSON-LD generator

Layout: `site/` is the Astro site, `subs/` is reserved for child repos.

Stack: Astro, React islands, Tailwind v4, shadcn/ui, `@chirag127/oriz-shell` and `@chirag127/oriz-design` from `oriz-kit`.

Commands (in `site/`): `pnpm install`, `pnpm test`, `pnpm build`.

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://cebgin.github.io';

const esc = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const url = (path: string) => `${SITE}${path}`;

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  // Static routes with their language alternates.
  const staticRoutes: Array<{ loc: string; alternates?: Array<{ hreflang: string; href: string }> }> = [
    {
      loc: '/',
      alternates: [
        { hreflang: 'en', href: url('/') },
        { hreflang: 'es', href: url('/es/') },
        { hreflang: 'x-default', href: url('/') },
      ],
    },
    {
      loc: '/es/',
      alternates: [
        { hreflang: 'en', href: url('/') },
        { hreflang: 'es', href: url('/es/') },
        { hreflang: 'x-default', href: url('/') },
      ],
    },
    {
      loc: '/blog/',
      alternates: [
        { hreflang: 'en', href: url('/blog/') },
        { hreflang: 'es', href: url('/es/blog/') },
        { hreflang: 'x-default', href: url('/blog/') },
      ],
    },
    {
      loc: '/es/blog/',
      alternates: [
        { hreflang: 'en', href: url('/blog/') },
        { hreflang: 'es', href: url('/es/blog/') },
        { hreflang: 'x-default', href: url('/blog/') },
      ],
    },
    {
      loc: '/links/',
      alternates: [
        { hreflang: 'es', href: url('/links/') },
        { hreflang: 'en', href: url('/links/?lang=en') },
      ],
    },
  ];

  // Published posts, pairing translations when both languages share a slug.
  const bySlug = new Map<string, Record<string, string>>();
  for (const entry of posts) {
    const slug = entry.id.split('/').slice(1).join('/');
    const path = `${entry.data.lang === 'es' ? '/es/blog/' : '/blog/'}${slug}/`;
    const langs = bySlug.get(slug) ?? {};
    langs[entry.data.lang] = url(path);
    bySlug.set(slug, langs);
  }

  const entries: string[] = [];

  for (const route of staticRoutes) {
    const links = (route.alternates ?? [])
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(alt.href)}"/>`
      )
      .join('\n');
    entries.push(
      `  <url>\n    <loc>${esc(url(route.loc))}</loc>${links ? `\n${links}` : ''}\n  </url>`
    );
  }

  for (const entry of posts) {
    const slug = entry.id.split('/').slice(1).join('/');
    const path = `${entry.data.lang === 'es' ? '/es/blog/' : '/blog/'}${slug}/`;
    const langs = bySlug.get(slug) ?? {};
    const alternates: Array<{ hreflang: string; href: string }> = [];
    if (langs.en) alternates.push({ hreflang: 'en', href: langs.en });
    if (langs.es) alternates.push({ hreflang: 'es', href: langs.es });
    if (langs.en && langs.es) alternates.push({ hreflang: 'x-default', href: langs.en });
    const links = alternates
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${esc(alt.hreflang)}" href="${esc(alt.href)}"/>`
      )
      .join('\n');
    entries.push(
      `  <url>\n    <loc>${esc(url(path))}</loc>\n    <lastmod>${entry.data.date.toISOString().slice(0, 10)}</lastmod>${
        links ? `\n${links}` : ''
      }\n  </url>`
    );
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join(
    '\n'
  )}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

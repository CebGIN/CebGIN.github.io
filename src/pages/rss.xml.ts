import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { copy } from '../data/site';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'Cebrián Iriarte — Process notes / Notas de proceso',
    description: `${copy.en.blog.lead} ${copy.es.blog.lead}`,
    site: context.site ?? 'https://cebgin.github.io',
    items: posts.map((entry) => {
      const slug = entry.id.split('/').slice(1).join('/');
      const prefix = entry.data.lang === 'es' ? '/es/blog/' : '/blog/';
      return {
        title: entry.data.title,
        description: entry.data.description,
        pubDate: entry.data.date,
        link: `${prefix}${slug}/`,
        categories: entry.data.tags,
        customData: `<language>${entry.data.lang}</language>`,
      };
    }),
    customData: '<language>en</language>',
  });
}

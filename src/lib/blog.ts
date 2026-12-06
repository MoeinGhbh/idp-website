import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n';

export type BlogPost = CollectionEntry<'blog'>;

/** Entry ids look like `fa/one-goal-many-paths`; the slug is everything after the locale folder. */
export const postSlug = (entry: BlogPost): string => entry.id.split('/').slice(1).join('/');

export const postLocale = (entry: BlogPost): Locale => entry.id.split('/')[0] as Locale;

export async function getPosts(locale: Locale): Promise<BlogPost[]> {
  const posts = await getCollection('blog', (entry) => postLocale(entry) === locale && !entry.data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostPaths(locale: Locale) {
  const posts = await getPosts(locale);
  return posts.map((post) => ({ params: { slug: postSlug(post) }, props: { post, slug: postSlug(post) } }));
}

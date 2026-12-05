import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

import { SITE, CATEGORIES, articleUrl, categoryUrl } from '../config/site';

const absolute = (path: string) => new URL(path, SITE.url).toString();

export const GET: APIRoute = async () => {
  const posts = await getCollection('articles', ({ data }) => data.draft !== true);

  const sections = Object.values(CATEGORIES).map((category) => {
    const links = posts
      .filter((post) => post.data.category === category.slug)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((post) => `- [${post.data.title}](${absolute(articleUrl(post.id))}): ${post.data.description}`);

    return [
      `## ${category.name}`,
      '',
      `- [Chuyên mục ${category.name}](${absolute(categoryUrl(category.slug))}): ${category.description}`,
      ...links,
    ].join('\n');
  });

  const about = [
    '## Về website',
    '',
    `- [Giới thiệu](${absolute('/gioi-thieu/')})`,
    `- [Quy trình biên tập](${absolute('/quy-trinh-bien-tap/')})`,
    `- [Nguồn thông tin](${absolute('/nguon-thong-tin/')})`,
    `- [Cách chúng tôi kiếm tiền](${absolute('/cach-chung-toi-kiem-tien/')})`,
    `- [Liên hệ](${absolute('/lien-he/')})`,
  ].join('\n');

  const body = [`# ${SITE.name}`, `> ${SITE.description}`, ...sections, about].join('\n\n');

  return new Response(`${body}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

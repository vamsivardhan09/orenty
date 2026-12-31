import { MetadataRoute } from 'next';
import { siteContent, challengesList } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    '/products',
    ...siteContent.products.map((p) => `/products/${p.slug}`),
    '/work',
    '/lab',
    ...challengesList.map((c) => `/lab/${c.slug}`),
    '/apply',
    '/careers',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];

  return paths.map((path) => ({
    url: `${siteContent.meta.siteUrl}${path}`,
    lastModified: new Date(),
  }));
}

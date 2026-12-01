import type { MetadataRoute } from 'next';
import { courses } from '@/data/courses';
import { articles } from '@/data/socialProof';
import { siteConfig } from '@/data/siteConfig';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '/',
    '/about/',
    '/courses/',
    '/results/',
    '/learn/',
    '/platform/',
    '/contact/',
    '/privacy-policy/',
    '/terms/',
    '/refund-policy/',
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '/' || route === '/courses/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route.startsWith('/courses') ? 0.9 : 0.7,
  }));

  for (const course of courses) {
    entries.push({
      url: `${baseUrl}/courses/${course.slug}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  for (const post of articles) {
    entries.push({
      url: `${baseUrl}/learn/${post.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  return entries;
}

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/thank-you/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

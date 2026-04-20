import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://creativeink.studio';

  const routes = ['', '/services', '/portfolio', '/about', '/process', '/contact'];
  const baseRoutes = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const projectSlugs = ['luxury-skincare-brand', 'fintech-startup', 'personal-brand', 'e-commerce-fashion-brand'];
  const projectRoutes = projectSlugs.map((slug) => ({
    url: `${baseUrl}/portfolio/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...baseRoutes, ...projectRoutes];
}

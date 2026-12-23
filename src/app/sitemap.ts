import { MetadataRoute } from 'next';
import { getBlogs, getProducts } from '@/services/firestore';
import { mergeWithSeoBlogs } from '@/data/seoBlogs';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');
  const now = new Date().toISOString();

  // Base public routes + dedicated Maharashtra city SEO pages
  const routes: MetadataRoute.Sitemap = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/catalogue', priority: 0.9, changeFrequency: 'daily' as const },
    { path: '/book', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/numerologist-in-akola', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/numerologist-in-pune', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/numerologist-in-mumbai', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/vastu-consultant-in-pune', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/online-numerology-consultation-maharashtra', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/offers', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/workshops', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/events', priority: 0.75, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/testimonials', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/gallery', priority: 0.65, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  // Dynamic Blog & Product routes
  const [blogsResult, productsResult] = await Promise.allSettled([
    getBlogs(),
    getProducts(),
  ]);

  const rawBlogs = blogsResult.status === 'fulfilled' ? blogsResult.value || [] : [];
  if (blogsResult.status === 'rejected') {
    console.error('Error fetching blogs for sitemap:', blogsResult.reason);
  }

  const publishedBlogs = mergeWithSeoBlogs(rawBlogs).filter(
    (b) => b.slug && b.slug !== 'placeholder'
  );
  const blogRoutes: MetadataRoute.Sitemap = publishedBlogs.map((blog) => {
    let lastModifiedDate = new Date();
    if (blog.publishedAt) {
      const parsed = new Date(blog.publishedAt);
      if (!isNaN(parsed.getTime())) {
        lastModifiedDate = parsed;
      }
    }
    return {
      url: `${baseUrl}/blog/${encodeURIComponent(blog.slug)}`,
      lastModified: lastModifiedDate.toISOString(),
      changeFrequency: 'monthly',
      priority: 0.75,
    };
  });

  const productRoutes: MetadataRoute.Sitemap = [];
  if (productsResult.status === 'fulfilled') {
    const products = (productsResult.value || []).filter(
      (p) => p.id && p.id !== 'placeholder'
    );
    for (const product of products) {
      let lastModifiedDate = new Date();
      if (product.createdAt) {
        const parsed = new Date(product.createdAt);
        if (!isNaN(parsed.getTime())) {
          lastModifiedDate = parsed;
        }
      }
      productRoutes.push({
        url: `${baseUrl}/catalogue/${encodeURIComponent(product.id)}`,
        lastModified: lastModifiedDate.toISOString(),
        changeFrequency: 'weekly',
        priority: product.featured ? 0.85 : 0.75,
      });
    }
  } else {
    console.error('Error fetching products for sitemap:', productsResult.reason);
  }

  return [...routes, ...productRoutes, ...blogRoutes];
}

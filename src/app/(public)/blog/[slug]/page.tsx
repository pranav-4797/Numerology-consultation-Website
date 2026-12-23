import type { Metadata } from 'next';
import { getBlogs, getBlogBySlug } from '@/services/firestore';
import { mergeWithSeoBlogs, getSeoBlogBySlug } from '@/data/seoBlogs';
import BlogDetailClient from './BlogDetailClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');

function getShareableImageUrl(image?: string): string {
  if (image && /^https?:\/\//i.test(image)) return image;
  return `${SITE_URL}/og-image.png`;
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  try {
    const blogs = await getBlogs();
    const published = mergeWithSeoBlogs(blogs || []);
    const list = published.map((b) => ({ slug: encodeURIComponent(b.slug) }));
    if (!list.some((item) => item.slug === 'placeholder')) {
      list.push({ slug: 'placeholder' });
    }
    return list;
  } catch (error) {
    console.error('Error generating static params for blog:', error);
    return [
      ...mergeWithSeoBlogs([]).map((b) => ({ slug: encodeURIComponent(b.slug) })),
      { slug: 'placeholder' },
    ];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = slug ? decodeURIComponent(slug) : '';

  try {
    const firestoreBlog =
      decodedSlug && decodedSlug !== 'placeholder'
        ? await getBlogBySlug(decodedSlug)
        : null;
    const blog =
      (firestoreBlog && firestoreBlog.status !== 'draft' ? firestoreBlog : null) ||
      getSeoBlogBySlug(decodedSlug);

    if (!blog || blog.status === 'draft') {
      return {
        title: 'Numerology & Vastu Article',
        description:
          'Read expert guides on Numerology, Vastu Shastra, Loshu Grid, crystals, and holistic energy science by Divya Urja.',
        robots: decodedSlug === 'placeholder' ? { index: false, follow: false } : undefined,
      };
    }

    const canonicalUrl = `${SITE_URL}/blog/${encodeURIComponent(blog.slug)}`;
    const description = (blog.excerpt || blog.title || '')
      .replace(/[#*_`>]/g, '')
      .trim()
      .slice(0, 158);
    const shareImage = getShareableImageUrl(blog.coverImage);

    return {
      title: {
        absolute: `${blog.title} | Divya Urja`,
      },
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: `${blog.title} | Divya Urja`,
        description,
        url: canonicalUrl,
        type: 'article',
        publishedTime: blog.publishedAt || undefined,
        images: [
          {
            url: shareImage,
            alt: blog.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${blog.title} | Divya Urja`,
        description,
        images: [shareImage],
      },
    };
  } catch {
    return {
      title: 'Numerology & Vastu Article',
    };
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let blog = null;
  const decodedSlug = slug ? decodeURIComponent(slug) : '';
  if (decodedSlug && decodedSlug !== 'placeholder') {
    try {
      blog = await getBlogBySlug(decodedSlug);
      if (blog && blog.status === 'draft') {
        blog = null;
      }
    } catch (error) {
      console.error(`Error server-fetching blog slug "${decodedSlug}":`, error);
    }
    if (!blog) {
      blog = getSeoBlogBySlug(decodedSlug);
    }
  }

  const canonicalUrl = blog
    ? `${SITE_URL}/blog/${encodeURIComponent(blog.slug)}`
    : `${SITE_URL}/blog`;
  const shareImage = getShareableImageUrl(blog?.coverImage);

  const blogJsonLd = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: (blog.excerpt || blog.title).slice(0, 160),
        image: [shareImage],
        datePublished: blog.publishedAt || undefined,
        author: {
          '@type': 'Organization',
          name: 'Divya Urja',
          url: SITE_URL,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Divya Urja',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo.jpg`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      }
    : null;

  const breadcrumbJsonLd = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: blog.title, item: canonicalUrl },
        ],
      }
    : null;

  return (
    <>
      {blogJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <BlogDetailClient initialBlog={blog} slug={decodedSlug} />
    </>
  );
}

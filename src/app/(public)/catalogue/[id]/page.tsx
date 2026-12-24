import type { Metadata } from 'next';
import { getProductById, getProducts, getSiteSettings } from '@/services/firestore';
import ProductDetailClient from './ProductDetailClient';
import type { Product } from '@/types';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://divyaurja.in').replace(/\/$/, '');

function getShareableImageUrl(image?: string): string {
  if (!image) return `${SITE_URL}/og-image.png`;
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith('/')) return `${SITE_URL}${image}`;
  return `${SITE_URL}/og-image.png`;
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  try {
    const products = await getProducts();
    const list = (products || []).map((p) => ({ id: p.id }));
    if (!list.some((item) => item.id === 'placeholder')) {
      list.push({ id: 'placeholder' });
    }
    return list;
  } catch (error) {
    console.error('Error generating static params for catalogue products:', error);
    return [{ id: 'placeholder' }];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = id && id !== 'placeholder' ? await getProductById(id) : null;
    if (!product) {
      return {
        title: 'Spiritual Product Details | Divya Urja Catalogue',
        description:
          'Explore energized Rudraksha, Crystals, Yantras and Gemstone remedies at Divya Urja.',
        robots: id === 'placeholder' ? { index: false, follow: false } : undefined,
      };
    }

    const canonicalUrl = `${SITE_URL}/catalogue/${encodeURIComponent(product.id)}`;
    const productName = product.name.trim();
    const title = `${productName} | Buy Online | Divya Urja`;
    const description = (product.description || `Buy energized ${productName} online at Divya Urja.`).slice(0, 158);
    const shareImage = getShareableImageUrl(product.image);

    return {
      title: {
        absolute: title,
      },
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        images: [{ url: shareImage, alt: productName }],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [shareImage],
      },
    };
  } catch {
    return {
      title: 'Spiritual Product Details',
    };
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  let product: Product | null = null;
  let relatedProducts: Product[] = [];
  let whatsapp = '919822492488';

  try {
    const [prodData, allProducts, settings] = await Promise.all([
      id && id !== 'placeholder' ? getProductById(id) : Promise.resolve(null),
      getProducts(),
      getSiteSettings(),
    ]);

    product = prodData;
    if (settings?.whatsapp) whatsapp = settings.whatsapp;

    if (allProducts && allProducts.length > 0) {
      // Find similar products in the same category, excluding the current one
      relatedProducts = allProducts
        .filter((p) => p.id !== id && (product ? p.category === product.category : true))
        .slice(0, 4);

      // If not enough in same category, pad with other products
      if (relatedProducts.length < 4) {
        const remaining = allProducts
          .filter((p) => p.id !== id && !relatedProducts.some((r) => r.id === p.id))
          .slice(0, 4 - relatedProducts.length);
        relatedProducts = [...relatedProducts, ...remaining];
      }
    }
  } catch (error) {
    console.error('Error fetching product detail:', error);
  }

  const canonicalUrl = product
    ? `${SITE_URL}/catalogue/${encodeURIComponent(product.id)}`
    : `${SITE_URL}/catalogue`;
  const shareImage = getShareableImageUrl(product?.image);

  const productJsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description || product.name,
        image: [shareImage],
        category: product.category,
        brand: {
          '@type': 'Brand',
          name: 'Divya Urja',
        },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'INR',
          price: product.price,
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            name: 'Divya Urja',
          },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: 100,
              currency: 'INR',
            },
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'IN',
            },
          },
        },
      }
    : null;

  const breadcrumbJsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Catalogue', item: `${SITE_URL}/catalogue` },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
        ],
      }
    : null;

  return (
    <>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <ProductDetailClient
        initialProduct={product}
        productId={id}
        initialRelatedProducts={relatedProducts}
        whatsappNumber={whatsapp}
      />
    </>
  );
}

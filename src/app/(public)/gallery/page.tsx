import { getGalleryImages } from '@/services/firestore';
import GalleryClient from './GalleryClient';
import type { GalleryImage } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function GalleryPage() {
  let images: GalleryImage[] = [];
  try {
    images = await getGalleryImages();
  } catch (error) {
    console.error('Error server-side fetching gallery images:', error);
  }

  return <GalleryClient initialImages={images} />;
}

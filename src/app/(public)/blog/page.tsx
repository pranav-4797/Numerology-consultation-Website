import { getBlogs } from '@/services/firestore';
import { mergeWithSeoBlogs } from '@/data/seoBlogs';
import BlogClient from './BlogClient';
import type { Blog } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function BlogPage() {
  let blogs: Blog[] = [];
  try {
    const rawBlogs = await getBlogs();
    blogs = mergeWithSeoBlogs(rawBlogs);
  } catch (error) {
    console.error('Error server-side fetching blogs:', error);
    blogs = mergeWithSeoBlogs([]);
  }

  return <BlogClient initialBlogs={blogs} />;
}

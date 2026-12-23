import { getTestimonials } from '@/services/firestore';
import TestimonialsClient from './TestimonialsClient';
import type { Testimonial } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function TestimonialsPage() {
  let testimonials: Testimonial[] = [];
  try {
    testimonials = await getTestimonials();
  } catch (error) {
    console.error('Error server-side fetching testimonials:', error);
  }

  return <TestimonialsClient initialTestimonials={testimonials} />;
}

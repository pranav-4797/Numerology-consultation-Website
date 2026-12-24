import { getServices } from '@/services/firestore';
import BookClient from './BookClient';
import type { Service } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function BookAppointmentPage() {
  let services: Service[] = [];
  try {
    const rawServices = await getServices();
    // Strip unused image field from /book RSC payload (BookClient never renders service images)
    services = rawServices.map((s) => ({ ...s, image: '' }));
  } catch (error) {
    console.error('Error server-side fetching services for booking page:', error);
  }

  return <BookClient initialServices={services} />;
}

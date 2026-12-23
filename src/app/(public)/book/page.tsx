import { getServices } from '@/services/firestore';
import BookClient from './BookClient';
import type { Service } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function BookAppointmentPage() {
  let services: Service[] = [];
  try {
    services = await getServices();
  } catch (error) {
    console.error('Error server-side fetching services for booking page:', error);
  }

  return <BookClient initialServices={services} />;
}

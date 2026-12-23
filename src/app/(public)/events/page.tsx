import { getEvents } from '@/services/firestore';
import EventsClient from './EventsClient';
import type { Event } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function EventsPage() {
  let events: Event[] = [];
  try {
    events = await getEvents();
  } catch (error) {
    console.error('Error server-side fetching events:', error);
  }

  return <EventsClient initialEvents={events} />;
}

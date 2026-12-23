import { getOffers } from '@/services/firestore';
import OffersClient from './OffersClient';
import type { Offer } from '@/types';

export const dynamic = 'force-static';
export const revalidate = 3600;

export default async function PublicOffersPage() {
  let offers: Offer[] = [];
  try {
    offers = await getOffers();
  } catch (error) {
    console.error('Error server-side fetching offers:', error);
  }

  return <OffersClient initialOffers={offers} />;
}

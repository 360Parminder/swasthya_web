import type { Metadata } from 'next';
import StoreMockups from '@/views/StoreMockups';

export const metadata: Metadata = {
  title: 'Store Mockups',
  description: 'App Store and Google Play preview mockups for Swasthya.',
};

export default function StoreMockupsPage() {
  return <StoreMockups />;
}

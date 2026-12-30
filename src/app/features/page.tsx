import type { Metadata } from 'next';
import Features from '@/views/Features';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore Swasthya features including medication tracking, refill alerts, sleep architecture, and Care Circle family monitoring.',
};

export default function FeaturesPage() {
  return <Features />;
}

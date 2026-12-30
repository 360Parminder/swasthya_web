import type { Metadata } from 'next';
import Showcase from '@/views/Showcase';

export const metadata: Metadata = {
  title: 'Showcase',
  description:
    'Browse interactive app screenshots and workflows from the Swasthya health monitoring ecosystem.',
};

export default function ShowcasePage() {
  return <Showcase />;
}

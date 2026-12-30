import type { Metadata } from 'next';
import About from '@/views/About';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about the mission and team behind Swasthya, smart health monitoring powered by AI.',
};

export default function AboutPage() {
  return <About />;
}

import type { Metadata } from 'next';
import About from '@/views/About';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about the mission behind Swasthya — tracking medications and health details for you and your family without the chaos.',
};

export default function AboutPage() {
  return <About />;
}

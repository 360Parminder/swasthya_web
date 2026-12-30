import type { Metadata } from 'next';
import Contact from '@/views/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Swasthya team for support, feedback, or inquiries.',
};

export default function ContactPage() {
  return <Contact />;
}

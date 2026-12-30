import type { Metadata } from 'next';
import PrivacyPolicy from '@/views/LegalPrivacy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read how Swasthya protects and handles your personal health data.',
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}

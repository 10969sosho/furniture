import type { Metadata } from 'next';
import { HomePage } from '@/components/home/HomePage';

export const metadata: Metadata = {
  title: 'Premium Furniture & Interior',
  description: 'Furniture made for refined spaces. Explore SinarIndahTeknik collections.'
};

export default function Page() {
  return <HomePage />;
}

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Kerala festivals and gatherings by month',
  description: 'Fifteen Kerala festival guides by month and district, with venues, traditions, usual seasons and notes for visiting respectfully.',
  path: '/events',
});

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Kerala in the monsoon',
  description: 'How to plan a Kerala trip between June and September: flexible days, indoor alternatives, what to pack and where to check the weather.',
  path: '/monsoon-mode',
});

export default function MonsoonModeLayout({ children }: { children: React.ReactNode }) {
  return children;
}

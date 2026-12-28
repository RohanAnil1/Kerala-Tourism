import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Kerala trip planner',
  description: 'Build a Kerala journey of 1 to 21 days with ordered stops, daily notes, driving estimates, forecasts, a budget sheet and calendar export.',
  path: '/trip-planner',
});

export default function TripPlannerLayout({ children }: { children: React.ReactNode }) {
  return children;
}

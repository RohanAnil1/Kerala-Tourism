import type { Metadata } from 'next';
import Home from '@/components/editorial/Home';
import { destinations, districts } from '@/data/destinations';
import { festivalEvents } from '@/data/festivals';

export const metadata: Metadata = { alternates: { canonical: '/' } };
// The page follows the calendar in Kerala, so it is refreshed through the day.
export const revalidate = 3600;

export default function HomePage() {
  const placesByDistrict = Object.fromEntries(districts.map(district => [district.slug, destinations.filter(place => place.districtSlug === district.slug).slice(0, 3).map(({ name, slug }) => ({ name, slug }))]));
  const now = new Date();
  const month = Number(new Intl.DateTimeFormat('en-GB', { month: 'numeric', timeZone: 'Asia/Kolkata' }).format(now));
  const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'Asia/Kolkata' }).format(now);
  const festivals = festivalEvents.filter(event => event.months.includes(month)).map(event => ({ id: event.id, slug: event.slug, name: event.name, district: event.district, dateLabel: event.dateLabel, image: event.image }));
  return <Home geography={{ districts, placesByDistrict }} calendar={{ month, monthName, festivals }}/>;
}

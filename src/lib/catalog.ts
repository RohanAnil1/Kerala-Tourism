import { destinations, districts } from '@/data/destinations';
import { experiences } from '@/data/experiences';
import { allDishes } from '@/data/gods-own-flavours';
import { festivalEvents } from '@/data/festivals';
import { accommodations } from '@/data/accommodations';
import { blogPosts } from '@/data/blog';

// Server only: this pulls in every collection. Client components fetch /search-index.json.
export type CatalogType = 'Places' | 'Experiences' | 'Food' | 'Festivals' | 'Stays' | 'Stories';
export type CatalogItem = {
  type: CatalogType;
  title: string;
  summary: string;
  place: string;
  href: string;
  keywords: string;
  /** False while a place's identity is unverified: kept on the site, not offered to search engines. */
  indexable: boolean;
};

export const catalog: CatalogItem[] = [
  ...destinations.map((item): CatalogItem => {
    const unverified = item.locationReview?.status === 'unverified';
    return { type: 'Places', title: item.name, summary: unverified ? 'Location unverified. Read the location review before planning a visit.' : item.description, place: item.district, href: `/destinations/${item.slug}`, keywords: item.type.join(' '), indexable: !unverified };
  }),
  ...experiences.map((item): CatalogItem => ({ type: 'Experiences', title: item.title, summary: item.description, place: item.location, href: `/experiences/${item.slug}`, keywords: item.category, indexable: true })),
  ...allDishes.map((item): CatalogItem => ({ type: 'Food', title: item.name, summary: item.description, place: item.category === 'veg' ? 'Vegetarian' : 'Non-vegetarian', href: `/gods-own-flavours/${item.slug}`, keywords: `${item.malayalamName} ${item.dishType.replace('-', ' ')}`, indexable: true })),
  ...festivalEvents.map((item): CatalogItem => ({ type: 'Festivals', title: item.name, summary: item.summary, place: item.district, href: `/events/${item.slug}`, keywords: `${item.dateLabel} ${item.guide.venue}`, indexable: true })),
  ...accommodations.map((item): CatalogItem => ({ type: 'Stays', title: item.name, summary: item.description, place: item.location, href: `/accommodation/${item.slug}`, keywords: item.type, indexable: true })),
  ...blogPosts.map((item): CatalogItem => ({ type: 'Stories', title: item.title, summary: item.excerpt, place: item.category, href: `/blog/${item.slug}`, keywords: item.tags.join(' '), indexable: true })),
];

export const collectionPaths = [
  '/', '/destinations', '/map', '/experiences', '/gods-own-flavours', '/events', '/accommodation', '/blog', '/trip-planner', '/monsoon-mode', '/credits',
  ...districts.map(district => `/destinations?district=${district.slug}`),
];

import { districts } from '@/data/destinations';
import { travelBases } from '@/data/travel-guide';
import { nearest, roundedKm } from '@/lib/geo';
import type { SavedPlace } from '@/lib/saved-places';
import type { Destination } from '@/types';

/** The small record a browser keeps for a place, worked out on the server from the full catalogue. */
export function placeToSave(place: Destination): SavedPlace {
  const record: SavedPlace = { slug: place.slug, name: place.name, district: place.district, image: place.images[0] || '' };
  if (place.locationReview?.status === 'unverified') return record;
  const own = travelBases.find(base => base.href === `/destinations/${place.slug}`);
  if (own) return { ...record, base: own.id, baseNote: `${own.name} is one of the planner’s bases.` };
  const point = place.coordinates || districts.find(district => district.slug === place.districtSlug)?.coordinates;
  const [closest] = point ? nearest(point, travelBases, base => base) : [];
  if (!closest) return record;
  return {
    ...record,
    base: closest.item.id,
    baseNote: place.coordinates
      ? `${closest.item.name} is the closest planning base, ${roundedKm(closest.km)} away in a straight line. The road is longer.`
      : `${closest.item.name} is the closest planning base to ${place.district}. Confirm the exact location before you set out.`,
  };
}

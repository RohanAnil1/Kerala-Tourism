export type Point = { lat: number; lng: number };

/** Straight-line distance. Roads in Kerala are usually much longer than this. */
export function distanceKm(a: Point, b: Point) {
  const radians = Math.PI / 180;
  const lat = Math.sin(((b.lat - a.lat) * radians) / 2);
  const lng = Math.sin(((b.lng - a.lng) * radians) / 2);
  return 12742 * Math.asin(Math.sqrt(lat * lat + Math.cos(a.lat * radians) * Math.cos(b.lat * radians) * lng * lng));
}

export const nearest = <T,>(from: Point, items: T[], at: (item: T) => Point | undefined, count = 1) =>
  items
    .flatMap(item => { const point = at(item); return point ? [{ item, km: distanceKm(from, point) }] : []; })
    .sort((a, b) => a.km - b.km)
    .slice(0, count);

export const roundedKm = (km: number) => (km < 1 ? 'under 1 km' : `about ${Math.round(km)} km`);

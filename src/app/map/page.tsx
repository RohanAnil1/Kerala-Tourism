import { Suspense } from 'react';
import { PageIntro } from '@/components/editorial/Primitives';
import PlacesMap, { type MapPlace } from '@/components/editorial/PlacesMap';
import { destinations, districts } from '@/data/destinations';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Map of places in Kerala',
  description: 'See Kerala’s backwaters, hills, beaches, temples and forests on one map. Filter by landscape or district and open the guide for each place.',
  path: '/map',
});

export default function MapPage() {
  const places = destinations.flatMap((place): MapPlace[] => place.coordinates ? [{ slug: place.slug, name: place.name, district: place.district, districtSlug: place.districtSlug, types: place.type, lat: place.coordinates.lat, lng: place.coordinates.lng }] : []);
  return <>
    <PageIntro label="THE KERALA COLLECTION / MAP" title="Kerala, all at once." description="Every place in the guide with a confirmed position. Choose a landscape or a district, then follow a pin." backLink={{ href: '/destinations', label: 'Browse by district' }}/>
    <Suspense fallback={<p className="wrap planner-note">Opening the map…</p>}>
      <PlacesMap places={places} withheld={destinations.length - places.length} districts={districts.map(({ slug, name }) => ({ slug, name }))}/>
    </Suspense>
  </>;
}

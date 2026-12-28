'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

export type MapPlace = { slug: string; name: string; district: string; districtSlug: string; types: string[]; lat: number; lng: number };

export const landscapes = [['backwater', 'Backwaters'], ['hill', 'Hills'], ['beach', 'Coast'], ['heritage', 'Heritage & culture'], ['wildlife', 'Wildlife'], ['nature', 'Nature'], ['spiritual', 'Spiritual'], ['urban', 'Cities']] as const;

// Leaflet needs a browser, and only this page should carry its weight.
const MapCanvas = dynamic(() => import('./MapCanvas'), { ssr: false, loading: () => <p className="map-loading">Loading the map…</p> });

export default function PlacesMap({ places, districts, withheld }: { places: MapPlace[]; districts: { slug: string; name: string }[]; withheld: number }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [selected, setSelected] = useState<string | null>(null);
  const type = params.get('type') || '';
  const district = params.get('district') || '';
  const shown = useMemo(() => places.filter(place => (!type || place.types.includes(type)) && (!district || place.districtSlug === district)).sort((a, b) => a.name.localeCompare(b.name)), [places, type, district]);
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    setSelected(null);
    router.replace(`${pathname}${next.size ? `?${next}` : ''}`, { scroll: false });
  };
  return <section className="wrap places-map-section" aria-label="Map of places">
    <div className="discovery-filters places-map-filters">
      <label>Landscapes<select aria-label="Landscapes" value={type} onChange={event => update('type', event.target.value)}><option value="">All landscapes</option>{landscapes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Districts<select aria-label="Districts" value={district} onChange={event => update('district', event.target.value)}><option value="">All districts</option>{districts.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
    </div>
    <p className="planner-note" role="status">{shown.length} {shown.length === 1 ? 'place' : 'places'} on the map.{!type && !district ? ` ${withheld} more are in the guide without a pin, because their exact position isn’t confirmed.` : ''}</p>
    {shown.length === 0
      ? <div className="empty-state"><h2>No pins here yet.</h2><p>No places match both choices.</p><button type="button" className="button" onClick={() => { setSelected(null); router.replace(pathname, { scroll: false }); }}>Show every place</button></div>
      : <div className="places-map-layout">
          <div className="places-map"><MapCanvas places={shown} selected={selected} onSelect={setSelected}/></div>
          <ul className="places-map-list" aria-label="Places on the map" tabIndex={0}>{shown.map(place => <li key={place.slug} className={selected === place.slug ? 'is-selected' : undefined}>
            <button type="button" aria-label={`Show ${place.name} on the map`} aria-pressed={selected === place.slug} onClick={() => setSelected(place.slug)}><MapPin size={17} aria-hidden="true"/></button>
            <Link href={`/destinations/${place.slug}`}><span><strong>{place.name}</strong><small>{place.district}</small></span><ArrowUpRight size={16} aria-hidden="true"/></Link>
          </li>)}</ul>
        </div>}
    <p className="planner-note">Pins are for orientation. Confirm the public entrance and access before setting out.</p>
  </section>;
}

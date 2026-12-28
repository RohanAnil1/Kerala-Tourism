'use client';

import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import type { CircleMarker as LeafletCircle } from 'leaflet';
import { useEffect, useRef } from 'react';
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet';
import type { MapPlace } from './PlacesMap';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function FitPlaces({ places }: { places: MapPlace[] }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(places.map(place => [place.lat, place.lng] as [number, number]), { padding: [30, 30], maxZoom: 12, animate: !calm() });
  }, [map, places]);
  return null;
}

export default function MapCanvas({ places, selected, onSelect }: { places: MapPlace[]; selected: string | null; onSelect: (slug: string) => void }) {
  const markers = useRef<Record<string, LeafletCircle | null>>({});
  return <MapContainer center={[10.4, 76.4]} zoom={7} scrollWheelZoom={false} className="places-map-canvas">
    <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'/>
    <FitPlaces places={places}/>
    <FocusPlace places={places} selected={selected} markers={markers}/>
    {places.map(place => <CircleMarker key={place.slug} ref={marker => { markers.current[place.slug] = marker; }} center={[place.lat, place.lng]} radius={selected === place.slug ? 10 : 7} pathOptions={{ color: '#ffffff', weight: 1.5, fillColor: selected === place.slug ? '#9c5335' : '#254d38', fillOpacity: 0.92 }} eventHandlers={{ click: () => onSelect(place.slug) }}>
      <Popup><strong>{place.name}</strong><br/>{place.district}<br/><Link href={`/destinations/${place.slug}`}>Read the guide</Link></Popup>
    </CircleMarker>)}
  </MapContainer>;
}

function FocusPlace({ places, selected, markers }: { places: MapPlace[]; selected: string | null; markers: React.MutableRefObject<Record<string, LeafletCircle | null>> }) {
  const map = useMap();
  useEffect(() => {
    const place = places.find(item => item.slug === selected);
    if (!place) return;
    map.setView([place.lat, place.lng], Math.max(map.getZoom(), 11), { animate: !calm() });
    markers.current[place.slug]?.openPopup();
  }, [map, places, selected, markers]);
  return null;
}

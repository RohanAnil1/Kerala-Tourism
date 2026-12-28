'use client';

import Link from 'next/link';
import { Photo } from './Primitives';
import SaveButton from './SaveButton';
import AddToTrip from './AddToTrip';
import { useSavedPlaces } from '@/lib/saved-places';

export default function SavedPlaces() {
  const places = useSavedPlaces();
  return <section className="wrap saved-places" aria-label="Saved places">
    <p className="result-count" role="status"><span>{String(places.length).padStart(2, '0')}</span> {places.length === 1 ? 'saved place' : 'saved places'}</p>
    {places.length === 0
      ? <div className="empty-state"><h2>Nothing saved yet.</h2><p>Choose the heart on any destination to keep it here.</p><Link href="/destinations" className="button">Explore destinations</Link></div>
      : <div className="discovery-grid">{places.map(place => <article className="discovery-cell" key={place.slug}>
          <Link href={`/destinations/${place.slug}`} className="saved-card"><Photo src={place.image} subjectKey={`destinations/${place.slug}`} alt={place.name} className="saved-photo" sizes="(max-width: 767px) 100vw, (max-width: 900px) 50vw, 33vw"/><p className="eyebrow">{place.district}</p><h2>{place.name}</h2></Link>
          <SaveButton place={place}/>
          {place.base ? <AddToTrip place={place} outline/> : <p className="location-label">Location unverified, so it can’t be added to a trip yet.</p>}
        </article>)}</div>}
  </section>;
}

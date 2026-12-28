'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { SavedPlace } from '@/lib/saved-places';

export default function AddToTrip({ place, outline = false }: { place: SavedPlace; outline?: boolean }) {
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!place.base) return null;
  const add = async () => {
    setBusy(true);
    try {
      // The planner's data is only needed once someone uses it.
      const { addPlaceToDraft } = await import('@/lib/trip-planner');
      const result = addPlaceToDraft({ name: place.name, base: place.base! });
      setAdded(result.ok);
      setMessage(result.ok ? result.message : result.error);
    } catch {
      setAdded(false);
      setMessage('The planner could not be loaded. Check your connection and try again.');
    }
    setBusy(false);
  };
  return <div className="add-to-trip">
    <button type="button" className={`button${outline ? ' button-outline' : ''}`} onClick={add} disabled={busy} aria-label={`Add ${place.name} to my trip`}><Plus size={17} aria-hidden="true" />Add to my trip</button>
    <div role="status">{message && <p className="planner-note">{message}{added && place.baseNote ? ` ${place.baseNote}` : ''}</p>}</div>
    {added && <Link href="/trip-planner" className="text-link">Open my trip<ArrowUpRight size={18} aria-hidden="true" /></Link>}
  </div>;
}

'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';
import { savingIsPersistent, toggleSaved, useSavedPlaces, type SavedPlace } from '@/lib/saved-places';

export default function SaveButton({ place, variant = 'card' }: { place: SavedPlace; variant?: 'card' | 'page' }) {
  const saved = useSavedPlaces().some(item => item.slug === place.slug);
  const [note, setNote] = useState('');
  const toggle = () => {
    const result = toggleSaved(place);
    setNote(result === 'full' ? 'You have saved 100 places. Remove one to save another.'
      : result === 'saved' && !savingIsPersistent() ? 'Saved for this visit only. Your browser is blocking storage.'
        : result === 'saved' ? `${place.name} saved.` : `${place.name} removed from saved places.`);
  };
  return <>
    <button type="button" className={variant === 'card' ? 'save-card' : 'button button-outline save-page'} aria-pressed={saved} aria-label={variant === 'card' ? `Save ${place.name}` : undefined} onClick={toggle}>
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {variant === 'page' && (saved ? 'Saved' : 'Save this place')}
    </button>
    <span className={variant === 'card' || !/only|100/.test(note) ? 'sr-only' : 'planner-note'} role="status">{note}</span>
  </>;
}

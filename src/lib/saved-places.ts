'use client';

import { useSyncExternalStore } from 'react';

export type SavedPlace = { slug: string; name: string; district: string; image: string; base?: string; baseNote?: string };

const KEY = 'kerala-saved-v1';
const LIMIT = 100;
const EMPTY: SavedPlace[] = [];
const listeners = new Set<() => void>();
let raw: string | null | undefined;
let places: SavedPlace[] = EMPTY;
let persistent = true;

const text = (value: unknown, max: number) => typeof value === 'string' && value.length <= max;
const valid = (value: unknown): value is SavedPlace => {
  const place = value as SavedPlace;
  return !!place && typeof place === 'object'
    && text(place.slug, 120) && /^[a-z0-9-]+$/i.test(place.slug)
    && text(place.name, 200) && !!place.name && text(place.district, 100)
    && text(place.image, 200) && (!place.image || place.image.startsWith('/media/'))
    && (place.base === undefined || text(place.base, 60))
    && (place.baseNote === undefined || text(place.baseNote, 400));
};

/** Browser storage can be blocked, edited or corrupt. Keep what is valid and never throw. */
export function parseSaved(value: string | null): SavedPlace[] {
  try {
    const list = JSON.parse(value || '[]');
    if (!Array.isArray(list)) return EMPTY;
    const seen = new Set<string>();
    return list.filter(valid).filter(place => !seen.has(place.slug) && seen.add(place.slug)).slice(0, LIMIT);
  } catch {
    return EMPTY;
  }
}

function snapshot() {
  if (!persistent) return places;
  try {
    const current = localStorage.getItem(KEY);
    if (current !== raw) { raw = current; places = parseSaved(current); }
  } catch {
    persistent = false;
  }
  return places;
}

function write(next: SavedPlace[]) {
  places = next;
  try {
    const value = JSON.stringify(next);
    localStorage.setItem(KEY, value);
    raw = value;
    persistent = true;
  } catch {
    // Keep working for this visit when the browser refuses storage.
    persistent = false;
  }
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  const changed = (event: StorageEvent) => { if (event.key === KEY || event.key === null) listener(); };
  listeners.add(listener);
  window.addEventListener('storage', changed);
  return () => { listeners.delete(listener); window.removeEventListener('storage', changed); };
}

export const useSavedPlaces = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);
export const savingIsPersistent = () => persistent;

export function toggleSaved(place: SavedPlace): 'saved' | 'removed' | 'full' {
  const current = snapshot();
  if (current.some(item => item.slug === place.slug)) {
    write(current.filter(item => item.slug !== place.slug));
    return 'removed';
  }
  if (current.length >= LIMIT) return 'full';
  write([place, ...current]);
  return 'saved';
}

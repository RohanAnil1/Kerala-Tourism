'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import Modal from './Modal';
import { groupResults, prepare, searchCatalog, type SearchEntry, type SearchRow } from '@/lib/site-search';

// Kept between openings so the list is fetched once per visit.
let loaded: SearchEntry[] | null = null;

export default function SiteSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(loaded);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    input.current?.select();
  }, [open]);
  useEffect(() => {
    if (!open || loaded) return;
    let current = true;
    setFailed(false);
    fetch('/search-index.json')
      .then(response => { if (!response.ok) throw new Error(String(response.status)); return response.json(); })
      .then((rows: SearchRow[]) => { loaded = prepare(rows); if (current) setEntries(loaded); })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [open, attempt]);
  const { groups, flat, total } = useMemo(() => {
    const { results, total } = searchCatalog(entries || [], query);
    const groups = groupResults(results);
    return { groups, flat: groups.flatMap(([, rows]) => rows), total };
  }, [entries, query]);
  const selected = Math.min(active, flat.length - 1);
  const move = (index: number) => {
    setActive(index);
    list.current?.querySelector(`#search-result-${index}`)?.scrollIntoView({ block: 'nearest' });
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || !flat.length) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); move((selected + 1) % flat.length); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); move((selected - 1 + flat.length) % flat.length); }
    else if (event.key === 'Enter') { event.preventDefault(); onClose(); router.push(flat[selected][3]); }
  };
  const typed = query.trim().length >= 2;
  return <Modal open={open} onClose={onClose} title="Search the guide" className="search-modal">
    <label className="search-field">
      <Search size={19} aria-hidden="true"/>
      <span className="sr-only">Search places, food, festivals, stays and stories</span>
      <input ref={input} type="search" value={query} onChange={event => { setQuery(event.target.value); setActive(0); }} onKeyDown={keys} placeholder="A place, a dish, a festival…" autoComplete="off" spellCheck={false} role="combobox" aria-expanded={flat.length > 0} aria-controls="site-search-results" aria-autocomplete="list" aria-activedescendant={flat.length ? `search-result-${selected}` : undefined}/>
    </label>
    <p className="planner-note search-status" role="status">
      {failed ? 'Search could not be loaded.' : !entries ? 'Loading the guide…' : !typed ? 'Search every place, experience, dish, festival, stay and story. English or Malayalam dish names work.' : total === 0 ? `Nothing matches “${query.trim()}”. Try a shorter word or another spelling.` : total > flat.length ? `Showing the ${flat.length} closest of ${total} matches.` : `${total} ${total === 1 ? 'match' : 'matches'}.`}
    </p>
    {failed && <button type="button" className="button button-outline" onClick={() => setAttempt(attempt + 1)}>Try again</button>}
    <div id="site-search-results" ref={list} role="listbox" aria-label="Search results" className="search-results">
      {groups.map(([type, rows]) => <div role="group" aria-label={type} key={type}>
        <p className="eyebrow" aria-hidden="true">{type}</p>
        {rows.map(row => {
          const index = flat.indexOf(row);
          return <Link key={row[3]} id={`search-result-${index}`} href={row[3]} role="option" aria-selected={index === selected} tabIndex={-1} onClick={onClose} onMouseMove={() => setActive(index)}>
            <span><strong>{row[1]}</strong><small>{row[2]}</small></span><ArrowUpRight size={16} aria-hidden="true"/>
          </Link>;
        })}
      </div>)}
    </div>
  </Modal>;
}

import type { CatalogType } from '@/lib/catalog';

export type SearchRow = [type: CatalogType, title: string, place: string, href: string, keywords: string, summary: string];
export type SearchEntry = { row: SearchRow; title: string; place: string; keywords: string; summary: string };

/** Visitors often know these places by their older names. */
const olderNames: Record<string, string> = {
  alleppey: 'alappuzha', cochin: 'kochi', trivandrum: 'thiruvananthapuram', calicut: 'kozhikode', quilon: 'kollam', trichur: 'thrissur', palghat: 'palakkad', cannanore: 'kannur', wynad: 'wayanad',
};

/** Removes accents from Latin letters only; Malayalam vowel signs carry meaning and stay. */
export const normalise = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase().replace(/[’']/g, '').replace(/[-/·,.()&:]+/g, ' ').replace(/\s+/g, ' ').trim();

export const prepare = (rows: SearchRow[]): SearchEntry[] =>
  rows.map(row => ({ row, title: normalise(row[1]), place: normalise(row[2]), keywords: normalise(row[4]), summary: normalise(row[5]) }));

const startsWord = (text: string, word: string) => ` ${text}`.includes(` ${word}`);

function wordScore(entry: SearchEntry, word: string) {
  if (startsWord(entry.title, word)) return 40;
  if (entry.title.includes(word)) return 24;
  if (startsWord(entry.keywords, word)) return 16;
  if (startsWord(entry.place, word)) return 14;
  if (startsWord(entry.summary, word)) return 6;
  return 0;
}

/** Every word must match somewhere. Title matches come first. */
export function searchCatalog(entries: SearchEntry[], input: string, limit = 24) {
  const query = normalise(input);
  if (query.length < 2) return { results: [] as SearchRow[], total: 0 };
  const words = query.split(' ');
  const scored = entries.flatMap(entry => {
    let score = entry.title === query ? 120 : entry.title.startsWith(query) ? 60 : 0;
    for (const word of words) {
      const best = Math.max(wordScore(entry, word), olderNames[word] ? wordScore(entry, olderNames[word]) : 0);
      if (!best) return [];
      score += best;
    }
    return [{ row: entry.row, score }];
  });
  scored.sort((a, b) => b.score - a.score || a.row[1].length - b.row[1].length || a.row[1].localeCompare(b.row[1]));
  return { results: scored.slice(0, limit).map(item => item.row), total: scored.length };
}

/** Groups follow their best result, so the strongest match is always at the top. */
export function groupResults(results: SearchRow[]) {
  const groups = new Map<CatalogType, SearchRow[]>();
  for (const row of results) groups.set(row[0], [...(groups.get(row[0]) || []), row]);
  return Array.from(groups);
}

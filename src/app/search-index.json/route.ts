import { catalog } from '@/lib/catalog';
import { shortDescription } from '@/lib/seo';
import type { SearchRow } from '@/lib/site-search';

export const dynamic = 'force-static';

export function GET() {
  const rows: SearchRow[] = catalog.map(item => [item.type, item.title, item.place, item.href, item.keywords, shortDescription(item.summary, 120)]);
  return Response.json(rows);
}

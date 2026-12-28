import type { MetadataRoute } from 'next';
import { catalog, collectionPaths } from '@/lib/catalog';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...collectionPaths, ...catalog.filter(item => item.indexable).map(item => item.href)].map(path => ({ url: absoluteUrl(path) }));
}

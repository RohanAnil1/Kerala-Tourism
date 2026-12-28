import type { Metadata } from 'next';

export const SITE_URL = 'https://kerala-tourism-five.vercel.app';
export const SITE_NAME = 'Kerala, at its own pace';
export const DEFAULT_PREVIEW = '/media/8493719d0a611e.jpg';

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Social cards use the optimizer because several original photographs are very large. */
export const previewImage = (src?: string | null) =>
  `/_next/image?url=${encodeURIComponent(src || DEFAULT_PREVIEW)}&w=1200&q=75`;

/** Search descriptions stop at a word, not in the middle of one. */
export function shortDescription(text: string, limit = 160) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  const cut = clean.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '')}…`;
}

export function pageMetadata({ title, description, path, image, imageAlt, noindex = false, article = false }: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  noindex?: boolean;
  article?: boolean;
}): Metadata {
  const fullTitle = `${title} | Kerala Field Guide`;
  const summary = shortDescription(description);
  const images = [{ url: previewImage(image), alt: image ? imageAlt || title : 'Kerala backwaters' }];
  return {
    title: fullTitle,
    description: summary,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description: summary, url: path, siteName: SITE_NAME, locale: 'en_US', type: article ? 'article' : 'website', images },
    twitter: { card: 'summary_large_image', title: fullTitle, description: summary, images },
    robots: { index: !noindex, follow: true },
  };
}

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Kerala', path: '/' }, ...trail].map((item, index) => ({
    '@type': 'ListItem', position: index + 1, name: item.name, item: absoluteUrl(item.path),
  })),
});

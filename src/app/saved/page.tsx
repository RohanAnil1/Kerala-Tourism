import { pageMetadata } from '@/lib/seo';
import { PageIntro } from '@/components/editorial/Primitives';
import SavedPlaces from '@/components/editorial/SavedPlaces';

export const metadata = pageMetadata({
  title: 'Your saved places',
  description: 'The Kerala places you have saved in this browser, ready to add to a trip.',
  path: '/saved',
  noindex: true,
});

export default function SavedPage() {
  return <><PageIntro label="YOUR KERALA / SAVED PLACES" title="Kept for later." description="Saved in this browser only, with no account needed. Add any of them to your trip when you’re ready."/><SavedPlaces/></>;
}

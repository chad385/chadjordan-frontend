import type { Metadata } from 'next';
import { permanentRedirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Retired page',
  description: 'This retired studio page is not part of the current Chad Jordan portfolio.',
  robots: { index: false, follow: false },
};

// The template's placeholder Services page was replaced by the homepage
// "Three ways in" section in the positioning rebuild (see CHANGES.md).
export default function ServicesPage() {
  permanentRedirect('/#session');
}

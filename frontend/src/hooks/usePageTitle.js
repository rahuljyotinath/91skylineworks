import { useEffect } from 'react';

/** @param {string} [brandSuffix] Pass '' to use `title` as the full document title (matches prerendered meta). */
export default function usePageTitle(title, brandSuffix = '91SkylineWorks') {
  useEffect(() => {
    if (!title) {
      document.title = brandSuffix || '91SkylineWorks';
      return;
    }
    document.title = brandSuffix ? `${title} — ${brandSuffix}` : title;
  }, [title, brandSuffix]);
}

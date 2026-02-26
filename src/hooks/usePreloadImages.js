import { useEffect, useRef } from 'react';

/**
 * Preloads images for upcoming cards so they're cached by the time
 * the user swipes to them. Avoids placeholder flash on mobile networks.
 *
 * @param {Array}  cats         - Full array of cat objects
 * @param {number} currentIndex - Index of the currently visible top card
 * @param {number} lookahead    - How many cards ahead to preload (default: 3)
 */
export function usePreloadImages(cats, currentIndex, lookahead = 3) {
  const preloaded = useRef(new Set());

  useEffect(() => {
    // Preload the next `lookahead` images beyond what's currently visible
    const start = currentIndex + 1;
    const end = Math.min(start + lookahead, cats.length);

    for (let i = start; i < end; i++) {
      const url = cats[i]?.url;
      if (url && !preloaded.current.has(url)) {
        const img = new Image();
        img.src = url;
        preloaded.current.add(url);
      }
    }
  }, [cats, currentIndex, lookahead]);
}

// Total number of cats to show per session
export const TOTAL_CATS = 15;

// Swipe distance (px) required to trigger a like/dislike
export const SWIPE_THRESHOLD = 80;

// Pool of cat display names
const CAT_NAMES = [
  'Whiskers', 'Luna', 'Mochi', 'Biscuit', 'Shadow',
  'Nala', 'Simba', 'Cleo', 'Felix', 'Ginger',
  'Pepper', 'Mittens', 'Oreo', 'Daisy', 'Smokey',
  'Tofu', 'Ziggy', 'Pickle', 'Beans', 'Mango',
];

/**
 * Generate an array of unique cat objects with Cataas image URLs.
 * Each call produces fresh URLs so restarting gives new cats.
 *
 * @param {number} count - How many cats to generate
 * @returns {{ id: number, name: string, url: string }[]}
 */
export function generateCats(count = TOTAL_CATS) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: CAT_NAMES[i % CAT_NAMES.length],
    url: `https://cataas.com/cat?width=600&height=800&t=${Date.now()}_${i}_${Math.random().toString(36).slice(2)}`,
  }));
}

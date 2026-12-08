import type { Lang } from './copy/types.ts';

// The phone screens are drawn in HTML (components/AppScreen.tsx). To use a real screenshot instead,
// drop it in src/screenshots/<lang>/<name>.webp (for example src/screenshots/fr/home.webp): it
// replaces the drawn screen for that language only.
const files: Partial<Record<string, string>> = import.meta.glob<string>('./screenshots/*/*.webp', {
  eager: true,
  import: 'default',
});

export type ShotName =
  | 'categories'
  | 'home'
  | 'leaderboard'
  | 'profile'
  | 'puzzle-dark'
  | 'puzzle'
  | 'result'
  | 'streak';

export const localizedShot = (name: ShotName, lang: Lang): string | undefined =>
  files[`./screenshots/${lang}/${name}.webp`];

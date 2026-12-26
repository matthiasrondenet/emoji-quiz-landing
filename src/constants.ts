export const DEVELOPER = 'YASD';
export const BASE = import.meta.env.BASE_URL;
// Used again once the Play listing exists (Phase 53)
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=io.yasd.emojiquiz';
// The app repo's release-apk.yml publishes emoji-quiz.apk as a release asset of this repo.
export const DOWNLOAD_URL =
  'https://github.com/matthiasrondenet/emoji-quiz-landing/releases/latest/download/emoji-quiz.apk';

// Contact details used across the legal pages. Values written as '[LIKE THIS]' render highlighted.
export const SUPPORT_EMAIL = 'emoji-quiz@yasd.io';
export const LAST_UPDATED = '2026-11-06';
export const PRIVACY_LAST_UPDATED = '2026-12-26';
export const HOSTING_PROVIDER = 'Railway';

export const PATHS = {
  home: BASE,
  privacy: `${BASE}privacy/`,
  terms: `${BASE}terms/`,
  deleteAccount: `${BASE}delete-account/`,
  support: `${BASE}support/`,
} as const;

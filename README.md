# Emoji Quiz — landing page

Vite + React + TypeScript site for the Emoji Quiz Android app. Five static pages: home (with a playable demo puzzle), privacy policy, terms of use, delete account, and support. Light and dark themes follow the system setting.

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build into dist/
npm run lint
```

## Settings

`src/constants.ts` holds the values shared across pages:

- `SUPPORT_EMAIL` and `HOSTING_PROVIDER`, used on the legal and support pages.
- `LAST_UPDATED` (terms of use) and `PRIVACY_LAST_UPDATED` (privacy policy). Bump the matching date when a text changes.
- `DOWNLOAD_URL`, the APK attached to this repository's latest release. It is published by `release-apk.yml` in the app repository.
- `PLAY_URL`, to check once the Play listing exists.

## Deployment

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). The workflow sets `VITE_BASE=/` because the site is served from the custom domain `emoji-quiz.yasd.io`. If you go back to the default `github.io/emoji-quiz-landing/` URL, use `/emoji-quiz-landing/` instead.

## App screens

The phone screens are drawn in HTML and CSS (`src/components/AppScreen.tsx`, texts in `src/copy/screens.ts`, styles in `src/app-screens.css`), so they follow the site language.

To show a real screenshot instead, add `src/screenshots/<lang>/<name>.webp`, where `<lang>` is `en` or `fr` and `<name>` is `home`, `puzzle`, `puzzle-dark`, `categories`, `profile`, `result`, `streak` or `leaderboard`. It replaces the drawn screen for that language only.

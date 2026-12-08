# Emoji Quiz — landing page

Vite + React + TypeScript site for the Emoji Quiz Android app. Five static pages: home (with a playable demo puzzle), privacy policy, terms of use, delete account, and support. Light and dark themes follow the system setting.

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build into dist/
npm run lint
```

## Before going live

Fill in the placeholders in `src/constants.ts` (they render highlighted in yellow): `SUPPORT_EMAIL`, `POSTAL_ADDRESS`, `LAST_UPDATED`, `CONSUMER_MEDIATOR`, `HOSTING_PROVIDER`. Check `PLAY_URL` once the Play listing exists.

## Deployment

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). The workflow sets `VITE_BASE=/` because the site is served from the custom domain `emoji-quiz.yasd.io`. If you go back to the default `github.io/emoji-quiz-landing/` URL, use `/emoji-quiz-landing/` instead.

## App screens

The phone screens are drawn in HTML and CSS (`src/components/AppScreen.tsx`, texts in `src/copy/screens.ts`, styles in `src/app-screens.css`), so they follow the site language.

To show a real screenshot instead, add `src/screenshots/<lang>/<name>.webp`, where `<lang>` is `en` or `fr` and `<name>` is `home`, `puzzle`, `puzzle-dark`, `categories`, `profile`, `result`, `streak` or `leaderboard`. It replaces the drawn screen for that language only.

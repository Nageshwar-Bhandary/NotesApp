# Notes – Firebase powered Keep-style app

Production-ready Google Keep–style notes experience built with Vite + React, Tailwind, Framer Motion, and Firebase (Auth + Firestore + Storage). The dashboard supports real-time synced notes with autosave, Markdown editing, attachments, tagging, pin/archive filters, Fuse.js fuzzy search, keyboard shortcuts, and a polished marketing landing page.

> **Firebase config**  
> This project expects your SDK config at `src/firebase/firebaseConfig.js`. Add your own keys or drop in the file provided by your Firebase project owner. The wrapper in `src/firebase/index.js` automatically initializes Auth, Firestore, and Storage.

## Features

- Landing page with hero, feature highlights, CTA, and responsive layout
- Email/password + Google Auth, persistent sessions, auth guard, account deletion
- Dashboard with 3-column layout: searchable list, live editor, tags/shortcuts
- Full CRUD for notes (create, edit, autosave, delete, pin, archive)
- Markdown editor + sanitized preview, color picker, tag chips, attachments upload
- Client-side Fuse.js fuzzy search combined with Firestore filters (user, tags, pin/archive)
- Keyboard shortcuts: `N` new note, `⌘/Ctrl + S` save, `⌘/Ctrl + K` focus search
- Light/dark theme toggle persisted in `localStorage` and mirrored in Settings
- Toast notifications, confirm dialogs, accessible components, responsive design
- Reusable Firebase helpers, `useNotes` hook with onSnapshot real-time updates
- Tag panel with live counts, debounced autosave (1.5s), attachment uploads to Storage
- Seed script, starter Firestore/Storage security rules, Vitest smoke test
- TODO: hook up Algolia/Elastic for large-scale full-text search when needed

## Tech stack

- Vite + React 19 (JavaScript), React Router, Context + hooks
- Tailwind CSS (JIT), custom tokens in `tailwind.config.js`
- Framer Motion animations, lucide-react icons, classnames utility
- Firebase SDK v9 modular (Auth, Firestore, Storage), Firebase Admin for seeding
- Fuse.js, react-markdown + rehype-sanitize, Vitest + Testing Library

## Project structure

```
src/
  firebase/          // firebaseConfig.js (provided) + initialization wrapper
  pages/             // Landing, Auth (Login/Register/AuthProvider), Dashboard views, Settings, About
  components/        // Header/Footer, Modal, ColorPicker, TagInput, Toast, etc.
  hooks/             // useNotes (Firestore sync), useTheme
  utils/             // firebaseHelpers, fuseSearch, useDebounce
  icons/             // lucide-react exports
  styles/            // Tailwind entry
  __tests__/         // Vitest smoke tests
scripts/seed.js      // Demo data seeding via Firebase Admin
firestore.rules      // Starter Firestore security rules
storage.rules        // Starter Storage security rules
```

## Getting started

1. **Install deps**
   ```bash
   npm install
   ```
2. **Provide Firebase config**
   - Create `src/firebase/firebaseConfig.js` (or copy the provided file) exporting your `firebaseConfig` object.
   - Ensure the credentials belong to a Firebase project with Auth, Firestore, and Storage enabled.
3. **Run the dev server**
   ```bash
   npm run dev
   ```
   The app is available at `http://localhost:5173`.

## Firebase setup checklist

- Enable **Email/Password** and **Google** providers inside Firebase Auth.
- Create **Cloud Firestore** in production mode and **Firebase Storage** bucket.
- Deploy rules and composite indexes (already defined in `firestore.rules`, `storage.rules`, and `firestore.indexes.json`):
  ```bash
  firebase deploy --only firestore:rules
  firebase deploy --only firestore:indexes
  firebase deploy --only storage:rules
  ```
  The indexes cover dashboard queries for archived/pinned/tag filters + `updatedAt`. If you skip this step, Firestore will throw “requires an index” errors.
- Optional: store user metadata in the `users` collection (already handled during registration).
- Configure additional indexes later if you change the query patterns.

## Available scripts

| Command           | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR                                |
| `npm run build`   | Production build to `dist/`                                   |
| `npm run preview` | Preview the production build                                  |
| `npm run lint`    | Run ESLint (flat config)                                      |
| `npm run test`    | Execute Vitest unit tests                                     |
| `npm run seed`    | Seed demo notes (see below)                                   |

## Seeding demo data

`npm run seed` uses `scripts/seed.js` and the Firebase Admin SDK.

Required env vars:

- `FIREBASE_SERVICE_ACCOUNT` – path to a service account JSON file
- `SEED_UID` – UID of the user that should receive the demo notes

Example:

```bash
FIREBASE_SERVICE_ACCOUNT=./service-account.json \
SEED_UID=fakeUid123 \
npm run seed
```

## Search strategy

- Firestore handles filtering by `userId`, `archived`, `pinned`, and single-tag queries.
- Up to 200 of the most recently updated notes are streamed via `onSnapshot`.
- Fuse.js performs fuzzy search across title/content/tags locally for fast ranking.
- TODO: integrate Algolia / Firestore full-text index when the dataset grows beyond what client-side Fuse can efficiently handle.

## Deployment

### Vercel or Netlify

1. Build the app (`npm run build`), then deploy the `dist/` directory.
2. Include `src/firebase/firebaseConfig.js` in the repo or inject it at build time (e.g., via environment template + CI step).
3. Remember to configure Firebase Auth authorized domains (add your deploy domain).

### Firebase Hosting

1. `npm run build`
2. `firebase init hosting` (if not already)
3. Set the public directory to `dist/`, configure as SPA (rewrite to `/index.html`)
4. `firebase deploy --only hosting`

## Testing & quality

- **Vitest + Testing Library** for UI smoke tests (`src/__tests__/landing.test.jsx`)
- **ESLint** flat config with React Refresh & hooks rules
- Tailwind + custom design tokens for consistent theming
- Accessibility considerations: semantic elements, aria labels, keyboard focus styles

## Notes & future enhancements

- Attachment deletion & quota management can be added by extending `firebaseHelpers`.
- Offline caching or virtualization for very long note lists could be layered in later.
- Integrating a dedicated full-text search service (Algolia, Typesense) is recommended beyond the first couple hundred notes.

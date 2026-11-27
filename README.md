# Soundwave — Music Playlist Manager

A responsive React music playlist manager built for the Frontend Developer Assignment.

## Features

- Load a song library from `public/songs.json` using Axios.
- Add new library songs with title, artist, genre, and duration.
- Delete library songs with confirmation; deleted tracks are also removed from playlists.
- Persist library edits in localStorage in addition to playlist data.
- Search tracks by title, artist, or genre and filter by genre.
- Create, rename, and delete playlists (unique names; delete confirmation).
- Add/remove tracks; duplicate tracks are prevented.
- Reorder playlist tracks with up/down controls.
- Playlist song count and total duration.
- Now Playing bar with Play/Pause, Next, and Previous (UI simulation; no audio playback required).
- Persist playlists in localStorage.
- Loading, empty playlist, and no-results states.
- Responsive layouts for mobile, tablet, and desktop.
- Reusable Button, Input, Modal, SongRow, PlaylistCard, and PlayerBar components.

## Project structure

- `src/App.jsx` — application state, playlist actions, library loading, and player controls.
- `src/components/Sidebar.jsx` — navigation and playlist shortcuts.
- `src/components/LibraryPage.jsx` — song library, search, genre filter, and add-song entry.
- `src/components/PlaylistPage.jsx` — playlist cards, details, remove/reorder, and song picker.
- `src/components/SongRow.jsx` — reusable song row and duration formatting.
- `src/components/SongActionsMenu.jsx` — per-song add/delete actions.
- `src/components/PlaylistCard.jsx` — reusable playlist card.
- `src/components/PlayerBar.jsx` — simulated now-playing controls.
- `src/components/Modal.jsx`, `Input.jsx`, `Button.jsx` — reusable UI primitives.
- `src/components/AddSongModal.jsx` — form to add a library song.
- `src/components/AddToPlaylistModal.jsx` — choose a destination playlist.
- `src/components/PlaylistSongPicker.jsx` — search and add songs to a playlist.
- `src/data/storage.js` — localStorage read/write helpers and starter playlists.
- `src/styles.css` — theme, layout, and responsive styles.
- `public/songs.json` — Axios-loaded starter song data.
- `vite.config.js` — Vite React plugin configuration.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
npm run preview
```

## Assumptions

- Audio playback is simulated because the assignment says real audio is not required.
- Playlist names are unique case-insensitively after trimming spaces.
- Each playlist stores song IDs, not duplicate song objects.
- The sample song collection is local mock data served from `public/songs.json`.
- Playlist and song-library changes are saved in the browser's localStorage on every update.
- The bundled `public/songs.json` is the initial library; library edits are browser-local and do not modify the JSON file.

## Design notes

Soundwave uses a dark, music-inspired interface with lavender accents, editorial typography, compact track rows, artwork gradients, and a persistent player. CSS is used for custom styling and responsive behavior; Tailwind is not required because the assignment explicitly allows plain CSS.

## What I would improve

- Add real audio previews and progress tracking.
- Add drag-and-drop reordering.
- Add keyboard shortcuts and accessible focus management.
- Add playlist artwork selection and export/import.
- Add automated tests for playlist validation and ordering.

## Suggested GitHub commit sequence

Make several focused commits instead of one large commit:

1. `chore: scaffold React app with Vite`
2. `feat: load mock song library with Axios`
3. `feat: add playlist CRUD and localStorage persistence`
4. `feat: add search, genre filter and playlist controls`
5. `feat: add simulated player and responsive UI`
6. `docs: add setup and project notes`

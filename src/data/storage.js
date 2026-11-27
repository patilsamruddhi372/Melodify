const PLAYLISTS_KEY = 'soundwave-playlists-v1';
const LIBRARY_KEY = 'soundwave-library-v1';

export const defaultPlaylists = [
  { id: 'p1', name: 'Late night drive', songIds: [1, 5, 9, 11] },
  { id: 'p2', name: 'Feel good', songIds: [2, 6, 10, 14] },
  { id: 'p3', name: 'Indie discoveries', songIds: [3, 7, 8, 13] },
];

function readArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key));
    return Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function writeValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Soundwave could not save ${key} to localStorage.`, error);
  }
}

export function loadPlaylists() {
  const saved = readArray(PLAYLISTS_KEY);
  return saved ?? defaultPlaylists.map((playlist) => ({ ...playlist, songIds: [...playlist.songIds] }));
}

export function savePlaylists(playlists) {
  writeValue(PLAYLISTS_KEY, playlists);
}

export function loadLibrary() {
  return readArray(LIBRARY_KEY);
}

export function saveLibrary(songs) {
  writeValue(LIBRARY_KEY, songs);
}

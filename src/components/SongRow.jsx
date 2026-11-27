
import React from 'react';
import { Play } from 'lucide-react';
import SongActionsMenu from './SongActionsMenu';

const palettes = [
  'cover-violet',
  'cover-blue',
  'cover-orange',
  'cover-pink',
  'cover-green',
  'cover-gold',
];

export default function SongRow({
  song,
  index,
  playing,
  onPlay,
  onAddToPlaylist,
  onDelete,
  onSongDetails,
  compact = false,
}) {
  const paletteIndex =
    Math.abs(Number(song.id) || index) % palettes.length;

  const initials = song.title
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2);

  return (
    <div
      className={`song-row ${compact ? 'song-row-compact' : ''} ${
        playing ? 'is-playing' : ''
      }`}
    >
      {/* Play button */}
      <button
      type='button'
        className="song-number"
        onClick={onPlay}
        aria-label={`Play ${song.title}`}
      >
        {playing ? (
          <span className="equalizer">
            <i />
            <i />
            <i />
          </span>
        ) : (
          <>
            <span className="number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <Play size={15} className="row-play" />
          </>
        )}
      </button>

      {/* Song cover */}
      <div className={`mini-cover ${palettes[paletteIndex]}`}>
        <span>{initials}</span>
      </div>

      {/* Click song title or artist to view details */}
      <button
        type="button"
        className="song-meta song-details-trigger"
        onClick={() => onSongDetails?.(song)}
        title="View song information"
      >
        <strong>{song.title}</strong>
        <span>{song.artist}</span>
      </button>

      {!compact && (
        <span className="song-genre">{song.genre}</span>
      )}

      <span className="song-duration">
        {formatDuration(song.duration)}
      </span>

      {/* Song actions menu */}
      <SongActionsMenu
        song={song}
        onAddToPlaylist={onAddToPlaylist}
        onDelete={onDelete}
      />
    </div>
  );
}

export function formatDuration(seconds) {
  const totalSeconds = Number(seconds || 0);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = Math.floor(totalSeconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

import React from 'react';
import { X, Music2, Play } from 'lucide-react';
import { formatDuration } from './SongRow';
import Button from './Button';

export default function SongDetailsModal({
  song,
  onClose,
  onPlay,
}) {
  if (!song) return null;

  const initials = song.title
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal song-details-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="song-details-title"
      >
        <div className="modal-head">
          <h2 id="song-details-title">Song Information</h2>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close song information"
          >
            <X size={18} />
          </button>
        </div>

        <div className="song-details-content">
          <div className="song-details-cover">
            <Music2 size={42} />
            <span>{initials}</span>
          </div>

          <div className="song-details-info">
            <h3>{song.title}</h3>
            <p>{song.artist}</p>
          </div>

          <div className="song-details-fields">
            <div className="song-details-field">
              <span>Genre</span>
              <strong>{song.genre || 'Not specified'}</strong>
            </div>

            <div className="song-details-field">
              <span>Duration</span>
              <strong>{formatDuration(song.duration)}</strong>
            </div>

            <div className="song-details-field">
              <span>Song ID</span>
              <strong>{song.id ?? 'Not available'}</strong>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>

          <Button
            variant="primary"
            onClick={() => {
              onPlay?.(song);
              onClose();
            }}
          >
            <Play size={15} fill="currentColor" />
            Play Song
          </Button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  ListMusic,
} from 'lucide-react';
import { formatDuration } from './SongRow';

export default function PlayerBar({
  song,
  isPlaying,
  onToggle,
  onNext,
  onPrevious,
  queueLength,
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);

    if (!song || !isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }

        return prev + 0.2;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [song, isPlaying]);

  return (
    <footer className="player-bar">
      <div className="player-track">
        {song ? (
          <>
            <div className="player-cover">
              <span>
                {song.title
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </span>
            </div>

            <div className="player-song">
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>
          </>
        ) : (
          <div className="player-empty">
            <ListMusic size={20} />
            <span>Choose a track to start listening</span>
          </div>
        )}
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button
            className="player-icon"
            onClick={onPrevious}
            disabled={!song}
            aria-label="Previous"
          >
            <SkipBack size={19} fill="currentColor" />
          </button>

          <button
            className="play-button"
            onClick={onToggle}
            disabled={!song}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause size={19} fill="currentColor" />
            ) : (
              <Play size={19} fill="currentColor" />
            )}
          </button>

          <button
            className="player-icon"
            onClick={onNext}
            disabled={!song}
            aria-label="Next"
          >
            <SkipForward size={19} fill="currentColor" />
          </button>
        </div>

        <div className="progress-row">
          <span>0:00</span>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span>{song ? formatDuration(song.duration) : '0:00'}</span>
        </div>
      </div>

      <div className="player-extra">
        <Volume2 size={17} />

        <div className="volume-track">
          <div />
        </div>

        <span className="queue-count">
          {queueLength} in queue
        </span>
      </div>
    </footer>
  );
}

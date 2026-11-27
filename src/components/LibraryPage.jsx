import React, { useState } from 'react';
import {
  Search,
  Plus,
  Sparkles,
  Play,
  SlidersHorizontal,
  Clock3,
  Heart,
} from 'lucide-react';

import Button from './Button';
import SongRow from './SongRow';
import SongDetailsModal from './SongDetailsModal';

export default function LibraryPage({
  songs,
  loading,
  search,
  genre,
  genres,
  filteredSongs,
  currentSong,
  isPlaying,
  onSearch,
  onGenre,
  onPlaySong,
  onAddToPlaylist,
  onDeleteSong,
  onAddSong,
}) {
  const [selectedSong, setSelectedSong] = useState(null);

  return (
    <>
      <section className="featured-banner">
        <div className="banner-copy">
          <span className="banner-kicker">
            <Sparkles size={13} /> MADE FOR YOUR MOMENT
          </span>

          <h2>
            Press play.
            <br />
            Let the world <em>fade out.</em>
          </h2>

          <p>A little rhythm goes a long way.</p>

          <Button
            onClick={() =>
              filteredSongs.length &&
              onPlaySong(filteredSongs[0], filteredSongs)
            }
          >
            <Play size={15} fill="currentColor" />
            Play something
          </Button>
        </div>

        <div className="banner-visual">
          <div className="banner-vinyl">
            <div />
            <div />
          </div>
          <div className="banner-sun" />
        </div>

        <div className="banner-badge">
          <span>✦</span> YOUR DAILY MIX
        </div>
      </section>

      <section className="section-heading">
        <div>
          <h2>
            Music library{' '}
            <span className="subtle-count">{songs.length} tracks</span>
          </h2>
          <p>All the sounds in one place.</p>
        </div>

        <Button onClick={onAddSong}>
          <Plus size={16} /> Add song
        </Button>
      </section>

      <div className="library-tools">
        <label className="search-box">
          <Search size={17} />

          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search songs, artists..."
          />

          <kbd>⌘ K</kbd>
        </label>

        <label className="genre-select">
          <SlidersHorizontal size={16} />

          <select
            value={genre}
            onChange={(event) => onGenre(event.target.value)}
          >
            {genres.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="song-table">
        <div className="song-table-head">
          <span>#</span>
          <span>TRACK</span>
          <span>GENRE</span>
          <span>
            <Clock3 size={14} />
          </span>
          <span />
        </div>

        {loading ? (
          <div className="loading-state">
            <span className="loader" />
            <p>Loading your music library...</p>
          </div>
        ) : filteredSongs.length ? (
          filteredSongs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              index={index}
              playing={
                currentSong?.id === song.id && isPlaying
              }
              onPlay={() => onPlaySong(song, filteredSongs)}
              onSongDetails={(song) => setSelectedSong(song)}
              onAddToPlaylist={() => onAddToPlaylist(song)}
              onDelete={() => onDeleteSong(song)}
            />
          ))
        ) : (
          <div className="empty-state">
            <Search size={24} />
            <strong>No tracks found</strong>
            <p>Try a different search or genre.</p>

            <Button
              variant="ghost"
              onClick={() => {
                onSearch('');
                onGenre('All genres');
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>

      <div className="library-foot">
        <span>
          Showing <strong>{filteredSongs.length}</strong> of {songs.length}{' '}
          tracks
        </span>

        <span>
          Made for your listening pleasure <Heart size={13} />
        </span>
      </div>

      {selectedSong && (
        <SongDetailsModal
          song={selectedSong}
          onClose={() => setSelectedSong(null)}
          onPlay={(song) => onPlaySong(song, filteredSongs)}
        />
      )}
    </>
  );
}
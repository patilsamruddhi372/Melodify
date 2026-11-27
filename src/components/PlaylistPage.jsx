import React, { useState } from 'react';
import {
  ListMusic,
  Plus,
  Play,
  Pencil,
  Trash2,
  Music2,
} from 'lucide-react';

import Button from './Button';
import PlaylistCard from './PlaylistCard';
import SongRow from './SongRow';
import PlaylistSongPicker from './PlaylistSongPicker';
import SongDetailsModal from './SongDetailsModal';

function totalDuration(songs) {
  return songs.reduce(
    (sum, song) => sum + Number(song.duration || 0),
    0
  );
}

export default function PlaylistPage({
  playlists,
  songs,
  activePlaylist,
  activeSongs,
  currentSong,
  isPlaying,
  showSongPicker,
  menuPlaylistId,
  onCreate,
  onSelectPlaylist,
  onPlayPlaylist,
  onRename,
  onDeletePlaylist,
  onPlaySong,
  onRemoveSong,
  onToggleSongPicker,
  onAddSong,
  onAddToPlaylist,
  onDeleteSong,
  onMenuPlaylist,
  onCloseMenu,
}) {
  const [selectedSong, setSelectedSong] = useState(null);

  return (
    <>
      <section className="section-heading playlist-page-heading">
        <div>
          <h2>
            My playlists{' '}
            <span className="subtle-count">
              {playlists.length} collections
            </span>
          </h2>
          <p>Every mood deserves its own mix.</p>
        </div>

        <Button onClick={onCreate}>
          <Plus size={16} /> New playlist
        </Button>
      </section>

      {playlists.length ? (
        <div className="playlist-grid">
          {playlists.map((playlist, index) => {
            const playlistSongs = playlist.songIds
              .map((id) => songs.find((song) => song.id === id))
              .filter(Boolean);

            return (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                index={index}
                songs={playlistSongs}
                active={playlist.id === activePlaylist?.id}
                onSelect={() => onSelectPlaylist(playlist.id)}
                onPlay={() => onPlayPlaylist(playlist)}
                onMenu={() => onMenuPlaylist(playlist.id)}
              />
            );
          })}
        </div>
      ) : (
        <div className="empty-state playlist-empty">
          <ListMusic size={28} />
          <strong>No playlists yet</strong>
          <p>Create your first playlist and start collecting songs.</p>

          <Button onClick={onCreate}>
            <Plus size={16} /> Create playlist
          </Button>
        </div>
      )}

      {activePlaylist && (
        <section className="playlist-detail">
          <div className="detail-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                SELECTED COLLECTION
              </span>

              <h2>{activePlaylist.name}</h2>

              <p>
                {activeSongs.length} songs ·{' '}
                {Math.round(totalDuration(activeSongs) / 60)} min total
              </p>
            </div>

            <div className="detail-actions">
              <Button
                variant="ghost"
                onClick={() => onRename(activePlaylist)}
              >
                <Pencil size={15} /> Rename
              </Button>

              <Button
                variant="ghost"
                className="danger-btn"
                onClick={() => onDeletePlaylist(activePlaylist)}
              >
                <Trash2 size={15} /> Delete
              </Button>

              <Button
                onClick={() => onPlayPlaylist(activePlaylist)}
                disabled={!activeSongs.length}
              >
                <Play size={15} fill="currentColor" /> Play all
              </Button>
            </div>
          </div>

          {activeSongs.length ? (
            <div className="detail-song-list">
              {activeSongs.map((song, index) => (
                <div className="detail-song" key={song.id}>
                  <SongRow
                    song={song}
                    index={index}
                    compact
                    playing={
                      currentSong?.id === song.id && isPlaying
                    }
                    onPlay={() => onPlaySong(song, activeSongs)}
                    onSongDetails={(song) => setSelectedSong(song)}
                    onAddToPlaylist={() => onAddToPlaylist(song)}
                    onDelete={() => onDeleteSong(song)}
                  />

                  <button
                    className="remove-from-playlist"
                    onClick={() => onRemoveSong(song.id)}
                    title="Remove from this playlist"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-playlist">
              <div className="empty-icon">
                <Music2 size={24} />
              </div>

              <div>
                <strong>This playlist is empty.</strong>
                <p>
                  Pick songs from your music library to build this playlist.
                </p>
              </div>

              <Button
                variant="secondary"
                onClick={onToggleSongPicker}
              >
                <Plus size={15} /> Add songs
              </Button>
            </div>
          )}

          {activeSongs.length > 0 && (
            <div className="playlist-add-more">
              <Button
                variant="secondary"
                onClick={onToggleSongPicker}
              >
                <Plus size={15} /> Add songs
              </Button>
            </div>
          )}

          {showSongPicker && (
            <PlaylistSongPicker
              songs={songs}
              playlist={activePlaylist}
              onAddSong={onAddSong}
              onClose={onToggleSongPicker}
              onPlay={(song) => onPlaySong(song, songs)}
              onAddToPlaylist={onAddToPlaylist}
              onDeleteSong={onDeleteSong}
            />
          )}
        </section>
      )}

      {menuPlaylistId && (
        <div
          className="floating-menu-backdrop"
          onClick={onCloseMenu}
        >
          <div
            className="floating-menu"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() =>
                onRename(
                  playlists.find(
                    (playlist) => playlist.id === menuPlaylistId
                  )
                )
              }
            >
              <Pencil size={15} /> Rename playlist
            </button>

            <button
              className="menu-danger"
              onClick={() =>
                onDeletePlaylist(
                  playlists.find(
                    (playlist) => playlist.id === menuPlaylistId
                  )
                )
              }
            >
              <Trash2 size={15} /> Delete playlist
            </button>
          </div>
        </div>
      )}

      {selectedSong && (
        <SongDetailsModal
          song={selectedSong}
          onClose={() => setSelectedSong(null)}
          onPlay={(song) => onPlaySong(song, activeSongs)}
        />
      )}
    </>
  );
}
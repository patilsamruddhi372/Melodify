import React from 'react';
import { X, ListMusic, ChevronRight } from 'lucide-react';

export default function AddToPlaylistModal({ song, playlists, onChoose, onClose, onCreatePlaylist }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal playlist-choice-modal" role="dialog" aria-modal="true" aria-labelledby="playlist-choice-title">
        <header className="modal-head">
          <div>
            <h2 id="playlist-choice-title">Add to playlist</h2>
            <p className="modal-subtitle">Choose where to add “{song.title}”.</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19} /></button>
        </header>

        {playlists.length ? (
          <div className="playlist-choice-list">
            {playlists.map((playlist) => (
              <button key={playlist.id} className="playlist-choice" onClick={() => onChoose(playlist.id)}>
                <span className="playlist-choice-icon"><ListMusic size={17} /></span>
                <span className="playlist-choice-name"><strong>{playlist.name}</strong><small>{playlist.songIds.length} songs</small></span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        ) : (
          <div className="simple-empty"><ListMusic size={25} /><strong>No playlists yet</strong><p>Create a playlist first, then add songs to it.</p><button className="create-playlist-from-song" onClick={onCreatePlaylist}>Create playlist</button></div>
        )}
      </section>
    </div>
  );
}

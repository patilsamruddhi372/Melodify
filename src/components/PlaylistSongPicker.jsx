import React, { useState } from 'react';
import { Search, Plus, Check, X } from 'lucide-react';
import SongRow from './SongRow';

export default function PlaylistSongPicker({ songs, playlist, onAddSong, onClose, onPlay, onAddToPlaylist, onDeleteSong }) {
  const [search, setSearch] = useState('');
  const addedIds = playlist.songIds;
  const availableSongs = songs.filter((song) => {
    const text = `${song.title} ${song.artist} ${song.genre}`.toLowerCase();
    return text.includes(search.trim().toLowerCase());
  });

  return (
    <section className="song-picker-panel">
      <div className="song-picker-heading">
        <div><h3>Add songs to {playlist.name}</h3><p>Choose from your complete music library.</p></div>
        <button className="icon-btn" onClick={onClose} aria-label="Close song picker"><X size={18} /></button>
      </div>
      <label className="song-picker-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search available songs..." /></label>
      {availableSongs.length ? (
        <div className="song-picker-list">
          {availableSongs.map((song, index) => {
            const isAdded = addedIds.includes(song.id);
            return (
              <div className="song-picker-row" key={song.id}>
                <SongRow song={song} index={index} onPlay={() => onPlay(song)} onAddToPlaylist={() => onAddToPlaylist(song)} onDelete={() => onDeleteSong(song)} />
                <button className={`picker-add-button ${isAdded ? 'is-added' : ''}`} disabled={isAdded} onClick={() => onAddSong(song)} title={isAdded ? 'Already in this playlist' : 'Add song'}>
                  {isAdded ? <Check size={17} /> : <Plus size={17} />}{isAdded ? 'Added' : 'Add'}
                </button>
              </div>
            );
          })}
        </div>
      ) : <div className="simple-empty"><Search size={22} /><strong>No songs found</strong><p>Try another song or artist name.</p></div>}
    </section>
  );
}

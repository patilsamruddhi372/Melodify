import React, { useState } from 'react';
import { MoreHorizontal, ListPlus, Trash2 } from 'lucide-react';

export default function SongActionsMenu({ song, onAddToPlaylist, onDelete }) {
  const [open, setOpen] = useState(false);

  function choose(action) {
    setOpen(false);
    action(song);
  }

  return (
    <div className="song-menu-wrap">
      <button
        className="song-menu-button"
        aria-label={`Options for ${song.title}`}
        title="Song options"
        onClick={() => setOpen((value) => !value)}
      >
        <MoreHorizontal size={21} />
      </button>

      {open && (
        <>
          <button className="song-menu-dismiss" aria-label="Close song menu" onClick={() => setOpen(false)} />
          <div className="song-options-menu">
            <button onClick={() => choose(onAddToPlaylist)}>
              <ListPlus size={16} /> Add to playlist
            </button>
            <button className="song-option-delete" onClick={() => choose(onDelete)}>
              <Trash2 size={16} /> Delete song
            </button>
          </div>
        </>
      )}
    </div>
  );
}

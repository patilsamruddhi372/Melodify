import React, { useState } from 'react';
import { X } from 'lucide-react';
import Button from './Button';
import Input from './Input';

export default function AddSongModal({ onSave, onClose }) {
  const [form, setForm] = useState({ title: '', artist: '', genre: '', duration: '' });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const title = form.title.trim();
    const artist = form.artist.trim();
    const genre = form.genre.trim();
    const duration = Number(form.duration);

    if (!title || !artist || !genre || !form.duration) {
      setError('Please fill in all fields.');
      return;
    }
    if (!Number.isFinite(duration) || duration <= 0) {
      setError('Please enter a valid duration in seconds.');
      return;
    }

    onSave({ id: Date.now(), title, artist, genre, duration });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="add-song-title">
        <header className="modal-head"><h2 id="add-song-title">Add a new song</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19} /></button></header>
        <form onSubmit={submit} className="add-song-form">
          <Input autoFocus label="Song title" name="title" placeholder="Enter song title" value={form.title} onChange={handleChange} maxLength={80} />
          <Input label="Artist" name="artist" placeholder="Enter artist name" value={form.artist} onChange={handleChange} maxLength={80} />
          <Input label="Genre" name="genre" placeholder="Pop, Indie, Rock..." value={form.genre} onChange={handleChange} maxLength={40} />
          <Input label="Duration in seconds" name="duration" inputType="number" placeholder="Example: 210" value={form.duration} onChange={handleChange} />
          {error && <p className="form-error">{error}</p>}
          <p className="modal-note">Example: 3 minutes 30 seconds = 210 seconds.</p>
          <div className="modal-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancel</Button><Button type="submit">Add song</Button></div>
        </form>
      </section>
    </div>
  );
}

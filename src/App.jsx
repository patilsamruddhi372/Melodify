import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { ChevronRight, Check } from 'lucide-react';
import Input from './components/Input';
import Modal from './components/Modal';
import PlayerBar from './components/PlayerBar';
import Sidebar from './components/Sidebar';
import LibraryPage from './components/LibraryPage';
import PlaylistPage from './components/PlaylistPage';
import AddToPlaylistModal from './components/AddToPlaylistModal';
import AddSongModal from './components/AddSongModal';
import { loadLibrary, loadPlaylists, saveLibrary, savePlaylists } from './data/storage';

export default function App() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playlists, setPlaylists] = useState(loadPlaylists);
  const [activePlaylistId, setActivePlaylistId] = useState('p1');
  const [activeTab, setActiveTab] = useState('library');
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All genres');
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerQueue, setPlayerQueue] = useState([]);
  const [playlistModalSong, setPlaylistModalSong] = useState(null);
  const [showAddSong, setShowAddSong] = useState(false);
  const [showSongPicker, setShowSongPicker] = useState(false);
  const [playlistModal, setPlaylistModal] = useState(null);
  const [playlistName, setPlaylistName] = useState('');
  const [modalError, setModalError] = useState('');
  const [menuPlaylistId, setMenuPlaylistId] = useState(null);
  const [toast, setToast] = useState('');

  // Load the saved library first. If it is not saved yet, load the starter songs.
  useEffect(() => {
    const savedSongs = loadLibrary();
    if (savedSongs) {
      setSongs(savedSongs);
      setLoading(false);
      return;
    }

    let isMounted = true;
    axios.get('/songs.json')
      .then((response) => { if (isMounted) setSongs(response.data); })
      .catch(() => { if (isMounted) setSongs([]); })
      .finally(() => { if (isMounted) setLoading(false); });

    return () => { isMounted = false; };
  }, []);

  useEffect(() => { savePlaylists(playlists); }, [playlists]);
  useEffect(() => { if (!loading) saveLibrary(songs); }, [songs, loading]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const activePlaylist = playlists.find((playlist) => playlist.id === activePlaylistId) || playlists[0];
  const activeSongs = useMemo(() => activePlaylist
    ? activePlaylist.songIds.map((id) => songs.find((song) => song.id === id)).filter(Boolean)
    : [], [activePlaylist, songs]);
  const genres = useMemo(() => ['All genres', ...new Set(songs.map((song) => song.genre))], [songs]);
  const filteredSongs = useMemo(() => songs.filter((song) => {
    const text = `${song.title} ${song.artist} ${song.genre}`.toLowerCase();
    const matchesSearch = !search.trim() || text.includes(search.trim().toLowerCase());
    const matchesGenre = genre === 'All genres' || song.genre === genre;
    return matchesSearch && matchesGenre;
  }), [songs, search, genre]);

  function showMessage(message) {
    setToast(message);
  }

  function openCreatePlaylist() {
    setPlaylistName('');
    setModalError('');
    setPlaylistModal({ type: 'create' });
  }

  function openRenamePlaylist(playlist) {
    if (!playlist) return;
    setPlaylistName(playlist.name);
    setModalError('');
    setPlaylistModal({ type: 'rename', playlist });
    setMenuPlaylistId(null);
  }

  function savePlaylistName(event) {
    event.preventDefault();
    const name = playlistName.trim();
    if (!name) {
      setModalError('Please enter a playlist name.');
      return;
    }

    const oldId = playlistModal.playlist?.id;
    const nameExists = playlists.some((playlist) => playlist.name.toLowerCase() === name.toLowerCase() && playlist.id !== oldId);
    if (nameExists) {
      setModalError('A playlist with this name already exists.');
      return;
    }

    if (playlistModal.type === 'create') {
      const newPlaylist = { id: `p${Date.now()}`, name, songIds: [] };
      setPlaylists((previous) => [newPlaylist, ...previous]);
      setActivePlaylistId(newPlaylist.id);
      setActiveTab('playlists');
      setShowSongPicker(true);
      showMessage('Playlist created. Add songs to get started.');
    } else {
      setPlaylists((previous) => previous.map((playlist) => playlist.id === oldId ? { ...playlist, name } : playlist));
      showMessage('Playlist renamed');
    }
    setPlaylistModal(null);
  }

  function deletePlaylist(playlist) {
    if (!playlist || !window.confirm(`Delete "${playlist.name}"?`)) return;
    const remaining = playlists.filter((item) => item.id !== playlist.id);
    setPlaylists(remaining);
    if (activePlaylistId === playlist.id) setActivePlaylistId(remaining[0]?.id || '');
    setMenuPlaylistId(null);
    setShowSongPicker(false);
    showMessage('Playlist deleted');
  }

  function addSongToPlaylist(song, playlistId = activePlaylistId) {
    const playlist = playlists.find((item) => item.id === playlistId);
    if (!playlist) {
      showMessage('Create a playlist first');
      return;
    }
    if (playlist.songIds.includes(song.id)) {
      showMessage('This song is already in the playlist');
      return;
    }
    setPlaylists((previous) => previous.map((item) => item.id === playlistId
      ? { ...item, songIds: [...item.songIds, song.id] }
      : item));
    showMessage(`Added "${song.title}" to ${playlist.name}`);
  }

  function removeSongFromPlaylist(songId) {
    if (!activePlaylist) return;
    setPlaylists((previous) => previous.map((playlist) => playlist.id === activePlaylist.id
      ? { ...playlist, songIds: playlist.songIds.filter((id) => id !== songId) }
      : playlist));
    showMessage('Song removed from playlist');
  }

  function deleteLibrarySong(song) {
    if (!window.confirm(`Delete "${song.title}" from your library and all playlists?`)) return;
    setSongs((previous) => previous.filter((item) => item.id !== song.id));
    setPlaylists((previous) => previous.map((playlist) => ({
      ...playlist,
      songIds: playlist.songIds.filter((id) => id !== song.id)
    })));
    setPlayerQueue((previous) => previous.filter((item) => item.id !== song.id));
    if (currentSong?.id === song.id) {
      setCurrentSong(null);
      setIsPlaying(false);
    }
    showMessage('Song deleted from library');
  }

  function addNewSong(song) {
    setSongs((previous) => [song, ...previous]);
    setShowAddSong(false);
    setSearch('');
    setGenre('All genres');
    showMessage(`Added "${song.title}" to your library`);
  }

  function playSong(song, queue = activeSongs) {
    setCurrentSong(song);
    setIsPlaying(true);
    setPlayerQueue(queue);
  }

  function playPlaylist(playlist) {
    const queue = playlist.songIds.map((id) => songs.find((song) => song.id === id)).filter(Boolean);
    if (!queue.length) {
      setActivePlaylistId(playlist.id);
      setActiveTab('playlists');
      setShowSongPicker(true);
      showMessage('This playlist is empty. Add songs below.');
      return;
    }
    setPlayerQueue(queue);
    setCurrentSong(queue[0]);
    setIsPlaying(true);
  }

  function changeSong(direction) {
    const queue = playerQueue.length ? playerQueue : activeSongs;
    if (!queue.length) return;
    const currentIndex = queue.findIndex((song) => song.id === currentSong?.id);
    const nextIndex = (currentIndex + direction + queue.length) % queue.length;
    setCurrentSong(queue[nextIndex]);
    setIsPlaying(true);
  }

  return (
    <div className="app-shell">
      <Sidebar songsCount={songs.length} playlists={playlists} activeTab={activeTab} activePlaylistId={activePlaylistId} onTabChange={setActiveTab} onSelectPlaylist={(id) => { setActivePlaylistId(id); setActiveTab('playlists'); setShowSongPicker(false); }} onCreatePlaylist={openCreatePlaylist} />

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{activeTab === 'library' ? 'Discover' : 'My playlists'}</strong></div><div className="topbar-right"><span className="status-dot" /><span className="online-label">All caught up</span><div className="top-avatar">S</div></div></header>
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL SOUNDTRACK</div><h1>{activeTab === 'library' ? <>Find your <span>next favorite.</span></> : <>Your music, <span>your way.</span></>}</h1><p className="welcome-sub">{activeTab === 'library' ? 'Explore your library, discover a vibe, and build the perfect playlist.' : 'Curate the soundtrack to every part of your day.'}</p></div><div className="welcome-art"><div className="welcome-disc"><div className="disc-inner"><div className="disc-center" /></div></div><span className="floating-note note-one">♪</span><span className="floating-note note-two">♫</span></div></section>

        {activeTab === 'library' ? (
          <LibraryPage songs={songs} loading={loading} search={search} genre={genre} genres={genres} filteredSongs={filteredSongs} currentSong={currentSong} isPlaying={isPlaying} onSearch={setSearch} onGenre={setGenre} onPlaySong={playSong} onAddToPlaylist={setPlaylistModalSong} onDeleteSong={deleteLibrarySong} onAddSong={() => setShowAddSong(true)} />
        ) : (
          <PlaylistPage playlists={playlists} songs={songs} activePlaylist={activePlaylist} activeSongs={activeSongs} currentSong={currentSong} isPlaying={isPlaying} showSongPicker={showSongPicker} menuPlaylistId={menuPlaylistId} onCreate={openCreatePlaylist} onSelectPlaylist={(id) => { setActivePlaylistId(id); setShowSongPicker(false); }} onPlayPlaylist={playPlaylist} onRename={openRenamePlaylist} onDeletePlaylist={deletePlaylist} onPlaySong={playSong} onRemoveSong={removeSongFromPlaylist} onToggleSongPicker={() => setShowSongPicker((value) => !value)} onAddSong={(song) => addSongToPlaylist(song, activePlaylist?.id)} onAddToPlaylist={setPlaylistModalSong} onDeleteSong={deleteLibrarySong} onMenuPlaylist={(id) => { setMenuPlaylistId(id); setActivePlaylistId(id); }} onCloseMenu={() => setMenuPlaylistId(null)} />
        )}

        <footer className="page-footer"><span>© 2026 Melodify Studio</span><span>Made with <span className="footer-heart">♥</span> and good music</span></footer>
      </main>

      <PlayerBar song={currentSong} isPlaying={isPlaying} onToggle={() => setIsPlaying((value) => !value)} onNext={() => changeSong(1)} onPrevious={() => changeSong(-1)} queueLength={playerQueue.length || activeSongs.length} />

      {playlistModalSong && <AddToPlaylistModal song={playlistModalSong} playlists={playlists} onChoose={(playlistId) => { addSongToPlaylist(playlistModalSong, playlistId); setPlaylistModalSong(null); }} onCreatePlaylist={() => { setPlaylistModalSong(null); openCreatePlaylist(); }} onClose={() => setPlaylistModalSong(null)} />}
      {showAddSong && <AddSongModal onSave={addNewSong} onClose={() => setShowAddSong(false)} />}
      {playlistModal && <Modal title={playlistModal.type === 'create' ? 'Create a playlist' : 'Rename playlist'} onClose={() => setPlaylistModal(null)} onSubmit={savePlaylistName} submitLabel={playlistModal.type === 'create' ? 'Create playlist' : 'Save changes'}><Input autoFocus label="Playlist name" placeholder="e.g. Sunday morning" value={playlistName} onChange={(event) => { setPlaylistName(event.target.value); setModalError(''); }} maxLength={48} />{modalError && <p className="form-error">{modalError}</p>}<p className="modal-note">Your new playlist starts empty. You can add songs whenever you like.</p></Modal>}
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  );
}

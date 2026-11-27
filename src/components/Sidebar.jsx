import React from 'react';
import { Headphones, Library, ListMusic, Plus, Sparkles, ArrowUpRight, MoreHorizontal } from 'lucide-react';

export default function Sidebar({ songsCount, playlists, activeTab, activePlaylistId, onTabChange, onSelectPlaylist, onCreatePlaylist }) {
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Headphones size={22} /></div><span>Melodify<span className="brand-dot">.</span></span></div>
      <div className="sidebar-label">MENU</div>
      <nav className="side-nav">
        <button className={activeTab === 'library' ? 'nav-item selected' : 'nav-item'} onClick={() => onTabChange('library')}><Library size={18} /><span>Discover</span><span className="nav-count">{songsCount}</span></button>
        <button className={activeTab === 'playlists' ? 'nav-item selected' : 'nav-item'} onClick={() => onTabChange('playlists')}><ListMusic size={18} /><span>My playlists</span><span className="nav-count">{playlists.length}</span></button>
      </nav>
      <div className="sidebar-label playlist-label">YOUR COLLECTION <button onClick={onCreatePlaylist} aria-label="Create playlist"><Plus size={16} /></button></div>
      <div className="sidebar-playlists">
        {playlists.map((playlist, index) => <button key={playlist.id} className={`sidebar-playlist ${playlist.id === activePlaylistId && activeTab === 'playlists' ? 'sidebar-playlist-active' : ''}`} onClick={() => onSelectPlaylist(playlist.id)}><span className={`sidebar-playlist-dot dot-${index % 5}`} /><span>{playlist.name}</span></button>)}
        {!playlists.length && <p className="sidebar-hint">Your playlists will appear here.</p>}
      </div>
      <div className="sidebar-bottom">
        <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17} /></div><strong>Your music, your mood.</strong><p>Make a playlist for every moment.</p><button onClick={onCreatePlaylist}>Create playlist <ArrowUpRight size={14} /></button></div>
        <div className="profile"><div className="avatar">S</div><div><strong>Sam</strong><span>Music lover</span></div><MoreHorizontal size={18} /></div>
      </div>
    </aside>
  );
}

import React from 'react';
import { Play, MoreHorizontal, Music2 } from 'lucide-react';
import Button from './Button';

const arts = ['art-purple','art-blue','art-pink','art-green','art-orange'];
export default function PlaylistCard({ playlist, index, songs, active, onSelect, onPlay, onMenu }) {
  const total = songs.reduce((sum,s)=>sum+s.duration,0);
  return <article className={`playlist-card ${active ? 'active-card' : ''}`}>
    <button className={`playlist-art ${arts[index%arts.length]}`} onClick={onSelect} aria-label={`Open ${playlist.name}`}>
      <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><Music2 size={34} strokeWidth={1.4}/>
      <span className="art-count">{String(songs.length).padStart(2,'0')}</span>
    </button>
    <div className="playlist-card-info"><button className="playlist-name" onClick={onSelect}>{playlist.name}</button><span>{songs.length} tracks · {Math.round(total/60)} min</span></div>
    <div className="playlist-card-actions"><button className="card-play" onClick={onPlay} aria-label={`Play ${playlist.name}`}><Play size={16} fill="currentColor"/></button><button className="icon-btn" onClick={onMenu} aria-label="Playlist options"><MoreHorizontal size={19}/></button></div>
  </article>;
}

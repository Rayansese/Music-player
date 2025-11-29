import React from 'react';
import { Track } from '../types';
import { Music, Play } from './Icons';

interface TrackListProps {
  tracks: Track[];
  currentTrackIndex: number;
  isPlaying: boolean;
  onSelectTrack: (index: number) => void;
}

const TrackList: React.FC<TrackListProps> = ({ 
  tracks, 
  currentTrackIndex, 
  isPlaying, 
  onSelectTrack 
}) => {
  if (tracks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 p-8 text-center">
        <Music size={48} className="mb-4 opacity-50" />
        <p>No songs added yet.</p>
        <p className="text-sm mt-2">Import audio files to get started.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
      <h3 className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-4 sticky top-0 bg-dark py-2 z-10">
        Playlist ({tracks.length})
      </h3>
      <div className="flex flex-col gap-1">
        {tracks.map((track, index) => {
          const isCurrent = index === currentTrackIndex;
          return (
            <div
              key={track.id}
              onClick={() => onSelectTrack(index)}
              className={`
                group flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200
                ${isCurrent ? 'bg-surface shadow-md' : 'hover:bg-white/5'}
              `}
            >
              <div className={`
                w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-colors
                ${isCurrent ? 'bg-primary text-white' : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700'}
              `}>
                {isCurrent && isPlaying ? (
                  <div className="flex gap-0.5 items-end h-3">
                    <div className="w-1 bg-white animate-[bounce_1s_infinite] h-full"></div>
                    <div className="w-1 bg-white animate-[bounce_1.2s_infinite] h-2/3"></div>
                    <div className="w-1 bg-white animate-[bounce_0.8s_infinite] h-full"></div>
                  </div>
                ) : (
                  <Music size={18} />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className={`truncate font-medium ${isCurrent ? 'text-primary' : 'text-slate-200'}`}>
                  {track.name}
                </h4>
                <p className="text-xs text-slate-500 truncate">
                  {track.artist || 'Unknown Artist'}
                </p>
              </div>

              {isCurrent && (
                <div className="text-primary">
                  <Play size={16} fill="currentColor" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrackList;
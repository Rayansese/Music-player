import React from 'react';
import { Volume2, VolumeX } from './Icons';

interface VolumeControlProps {
  volume: number;
  onVolumeChange: (volume: number) => void;
}

const VolumeControl: React.FC<VolumeControlProps> = ({ volume, onVolumeChange }) => {
  const isMuted = volume === 0;

  return (
    <div className="flex items-center gap-2 group">
      <button 
        onClick={() => onVolumeChange(isMuted ? 0.5 : 0)}
        className="text-slate-400 hover:text-white transition-colors"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
      <div className="relative w-24 h-1.5 bg-slate-700 rounded-full cursor-pointer group-hover:w-32 transition-all overflow-hidden">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div 
          className="h-full bg-slate-400 rounded-full"
          style={{ width: `${volume * 100}%` }}
        />
      </div>
    </div>
  );
};

export default VolumeControl;
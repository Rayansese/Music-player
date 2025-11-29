import React, { useRef, useCallback } from 'react';

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentTime, duration, onSeek }) => {
  const progressBarRef = useRef<HTMLDivElement>(null);

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration === 0) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const width = rect.width;
    const offsetX = Math.max(0, Math.min(clientX - rect.left, width));
    const percentage = offsetX / width;
    const newTime = percentage * duration;
    
    onSeek(newTime);
  }, [duration, onSeek]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="w-full flex flex-col gap-2">
      <div 
        className="relative w-full h-6 flex items-center cursor-pointer group"
        ref={progressBarRef}
        onClick={handleSeek}
        onTouchStart={handleSeek}
        onTouchMove={handleSeek}
      >
        {/* Background Track */}
        <div className="absolute w-full h-1.5 bg-slate-700 rounded-full overflow-hidden group-hover:h-2 transition-all">
          {/* Filled Track */}
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Thumb */}
        <div 
          className="absolute w-4 h-4 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-1/2"
          style={{ left: `${progress}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-slate-400 font-medium">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
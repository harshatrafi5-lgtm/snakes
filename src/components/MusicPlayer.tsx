import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "NEON PULSE",
    artist: "AI GENERATED",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "03:42"
  },
  {
    id: 2,
    title: "SYNTH WAVE ZERO",
    artist: "AI GENERATED",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "04:15"
  },
  {
    id: 3,
    title: "CYBERNETIC ECHO",
    artist: "AI GENERATED",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "02:58"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setCurrentTime(current);
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTrackEnd = () => {
    playNext();
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      {/* Left Sidebar: Music List */}
      <div className="flex flex-col gap-[20px] w-[280px]">
        <p className="text-[14px] font-sys uppercase tracking-[3px] text-[#666] mb-[10px] m-0">AUDIO_MATRIX_SEQ</p>
        
        {TRACKS.map((track, index) => (
          <div 
            key={track.id}
            className={`p-[15px] bg-[#111] border-l-[3px] transition-colors cursor-pointer tear ${
              index === currentTrackIndex 
                ? 'border-[#ff00ff] bg-[#1a1a1a]' 
                : 'border-[#666]'
            }`}
            onClick={() => {
              setCurrentTrackIndex(index);
              setIsPlaying(true);
            }}
          >
            <p className="font-digital text-[24px] mb-[4px] m-0">{track.title}</p>
            <p className="text-[12px] font-sys text-[#666] uppercase m-0">{track.artist} // {track.duration}</p>
          </div>
        ))}
      </div>

      {/* Bottom Controls */}
      <footer className="fixed bottom-0 left-0 w-full h-[120px] bg-[#111] border-t border-[#222] px-10 flex items-center justify-between z-50">
        
        <div className="flex items-center gap-[20px] w-[300px] tear">
          <div className="w-[60px] h-[60px] bg-[linear-gradient(45deg,#222,#444)] border border-[#555] flex items-center justify-center">
            <div className="w-[20px] h-[20px] bg-[#ff00ff] rounded-full animate-pulse blur-[2px]"></div>
          </div>
          <div>
            <p className="font-digital text-[28px] m-0 leading-none text-[#00f3ff]">{currentTrack.title}</p>
            <p className="text-[12px] font-sys text-[#666] uppercase m-0 mt-1">AI_CORE_ENGINE</p>
          </div>
        </div>

        <div className="flex items-center gap-[30px]">
          <button 
            onClick={playPrev}
            className="bg-transparent border border-[#333] text-white w-[44px] h-[44px] flex items-center justify-center cursor-pointer text-[18px] hover:border-[#00f3ff] hover:text-[#00f3ff] transition-colors font-sys"
          >
            &#171;
          </button>
          
          <button 
            onClick={togglePlay}
            className="bg-transparent border border-[#00f3ff] text-[#00f3ff] w-[64px] h-[64px] flex items-center justify-center cursor-pointer text-[24px] shadow-[0_0_10px_rgba(0,243,255,0.2)] hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-shadow tear"
          >
            {isPlaying ? <Pause size={24} className="fill-current" /> : <Play size={24} className="fill-current ml-1" />}
          </button>
          
          <button 
            onClick={playNext}
            className="bg-transparent border border-[#333] text-white w-[44px] h-[44px] flex items-center justify-center cursor-pointer text-[18px] hover:border-[#00f3ff] hover:text-[#00f3ff] transition-colors font-sys"
          >
            &#187;
          </button>
        </div>

        <div className="w-[300px]">
          <div className="flex justify-between font-sys text-[12px] text-[#666]">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(audioRef.current?.duration || 0)}</span>
          </div>
          <div className="h-[4px] bg-[#333] w-full relative mt-[10px]">
            <div 
              className="absolute left-0 top-0 h-full bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

      </footer>
    </>
  );
}

import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "DATA_STREAM_01.WAV",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "CORRUPT_SECTOR.WAV",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "SYS_OVERRIDE.WAV",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black border-2 border-[#f0f] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-3xl mx-auto uppercase font-mono">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className={`w-12 h-12 bg-[#0ff] flex items-center justify-center text-black font-bold border-2 border-black outline outline-2 outline-[#0ff] ${isPlaying ? 'animate-pulse' : ''}`}>
          AUDIO
        </div>
        <div className="flex flex-col">
          <span className="text-[#f0f] text-xs">STREAMING_DATA</span>
          <span className="text-white font-pixel text-2xl truncate max-w-[200px]">{currentTrack.title}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={prevTrack} className="text-[#0ff] hover:bg-[#0ff] hover:text-black border border-[#0ff] px-3 py-1 font-bold">
          {'<<'}
        </button>
        <button 
          onClick={togglePlay} 
          className="text-[#f0f] hover:bg-[#f0f] hover:text-black border-2 border-[#f0f] px-6 py-2 font-bold"
        >
          {isPlaying ? 'PAUSE' : 'PLAY'}
        </button>
        <button onClick={nextTrack} className="text-[#0ff] hover:bg-[#0ff] hover:text-black border border-[#0ff] px-3 py-1 font-bold">
          {'>>'}
        </button>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        <span className="text-[#f0f] text-sm font-bold cursor-pointer hover:text-white" onClick={() => setIsMuted(!isMuted)}>
          {isMuted || volume === 0 ? 'MUTE' : 'VOL'}
        </span>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-24"
        />
      </div>
    </div>
  );
};

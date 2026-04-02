import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#0ff] font-mono flex flex-col relative scanlines">
      <div className="bg-static"></div>
      
      <header className="relative z-10 py-6 px-4 border-b-4 border-[#f0f] bg-black">
        <h1 
          data-text="SYS.SNAKE_OS"
          className="glitch-text text-6xl md:text-8xl font-pixel font-black tracking-widest text-center"
        >
          SYS.SNAKE_OS
        </h1>
        <div className="absolute top-2 right-4 text-[#f0f] text-xs animate-pulse">
          REC // 0x00FF
        </div>
        <div className="absolute bottom-2 left-4 text-[#0ff] text-xs">
          V 1.0.4_ERR
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 gap-8 screen-tear">
        <SnakeGame />
      </main>

      <footer className="relative z-10 p-4 border-t-4 border-[#0ff] bg-black mt-auto">
        <MusicPlayer />
      </footer>
    </div>
  );
}

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-digital overflow-hidden flex flex-col selection:bg-[#ff00ff]/30 crt relative">
      <div className="noise"></div>
      
      {/* Header */}
      <header className="px-10 py-[30px] flex justify-between items-end border-b border-[#222] relative z-10">
        <h1 className="text-[130px] font-digital leading-[0.8] tracking-normal uppercase text-[#00f3ff] drop-shadow-[0_0_15px_rgba(0,243,255,0.4)] m-0 flex flex-col tear cursor-default">
          <span className="glitch-text" data-text="SYNTH">SYNTH</span>
          <span className="glitch-text" data-text="SNAKE">SNAKE</span>
        </h1>
        <div className="font-sys text-[14px] uppercase text-[#39ff14] tracking-[2px] pb-4 animate-pulse">
          SYS_STATUS: OPERATIONAL // NODE_V.04.12
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex justify-center items-center gap-[30px] px-10 pb-[120px] relative z-10">
        <MusicPlayer />
        <SnakeGame />
      </main>

    </div>
  );
}

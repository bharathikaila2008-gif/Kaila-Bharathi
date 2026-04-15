import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden relative">
      {/* Marquee Header */}
      <div className="border-b border-white/20 py-4 overflow-hidden whitespace-nowrap bg-[#050505]">
        <div className="marquee-track space-x-8 text-[var(--color-neon-green)] font-mono text-sm uppercase tracking-widest">
          <span>SYSTEM ONLINE</span>
          <span>•</span>
          <span>SNAKE PROTOCOL INITIATED</span>
          <span>•</span>
          <span>AUDIO MODULE ACTIVE</span>
          <span>•</span>
          <span>SYSTEM ONLINE</span>
          <span>•</span>
          <span>SNAKE PROTOCOL INITIATED</span>
          <span>•</span>
          <span>AUDIO MODULE ACTIVE</span>
          <span>•</span>
          <span>SYSTEM ONLINE</span>
          <span>•</span>
          <span>SNAKE PROTOCOL INITIATED</span>
          <span>•</span>
          <span>AUDIO MODULE ACTIVE</span>
          <span>•</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-px bg-white/20">
        {/* Main Game Area */}
        <div className="bg-[var(--color-brutal-black)] p-8 flex flex-col items-center justify-center relative">
          <div className="absolute top-8 left-8">
            <h1 className="font-display text-6xl lg:text-8xl tracking-tighter uppercase text-white/90">
              SNAKE<br />
              <span className="text-[var(--color-neon-green)]">01</span>
            </h1>
          </div>
          
          <div className="absolute top-8 right-8 text-right">
            <div className="status-label mb-1">CURRENT SCORE</div>
            <div className="font-mono text-4xl text-white">
              {score.toString().padStart(4, '0')}
            </div>
          </div>

          <div className="widget-container p-4 mt-16 z-10">
            <SnakeGame 
              onScoreChange={setScore} 
              isGameOver={isGameOver} 
              setIsGameOver={setIsGameOver} 
            />
          </div>
        </div>

        {/* Sidebar / Audio Module */}
        <div className="bg-[var(--color-brutal-black)] p-8 flex flex-col border-l border-white/20">
          <div className="mb-12">
            <div className="status-label mb-2">MODULE</div>
            <h2 className="font-display text-4xl tracking-tighter uppercase">AUDIO</h2>
          </div>
          
          <div className="flex-1 flex flex-col justify-center">
            <MusicPlayer />
          </div>
        </div>
      </div>
    </div>
  );
}

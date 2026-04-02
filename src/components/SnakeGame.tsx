import React from 'react';
import { useSnake } from '../hooks/useSnake';

export const SnakeGame = () => {
  const { snake, food, isGameOver, score, isPaused, resetGame, gridSize } = useSnake();

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex items-center justify-between w-full max-w-[400px] px-4 py-2 bg-black border-2 border-[#0ff]">
        <div className="flex items-center gap-3">
          <span className="text-[#f0f] font-pixel text-3xl animate-pulse">SCORE_ERR:</span>
          <span className="text-white font-pixel text-4xl">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="text-[#0ff] font-mono text-sm uppercase">
          {isPaused ? 'SYS_HALT' : 'SYS_RUN'}
        </div>
      </div>

      <div className="relative p-1 bg-[#f0f]">
        <div 
          className="bg-black relative"
          style={{
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)',
            display: 'grid',
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {/* Food */}
          <div 
            className="bg-[#f0f]"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                style={{
                  gridColumnStart: segment.x + 1,
                  gridRowStart: segment.y + 1,
                  backgroundColor: isHead ? '#fff' : '#0ff',
                  border: '1px solid #000'
                }}
              />
            );
          })}

          {/* Game Over Overlay */}
          {isGameOver && (
            <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-10 border-4 border-[#f0f]">
              <h2 
                data-text="FATAL_ERROR"
                className="glitch-text text-5xl font-pixel text-white mb-2"
              >
                FATAL_ERROR
              </h2>
              <p className="text-[#0ff] font-mono mb-6">MEM_DUMP: {score}</p>
              <button 
                onClick={resetGame}
                className="px-6 py-2 bg-black border-2 border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-black transition-none font-bold uppercase"
              >
                REBOOT_SYS
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="text-[#f0f] font-mono text-xs text-center uppercase">
        INPUT: [W,A,S,D] OR [ARROWS] <br/>
        INTERRUPT: [SPACE]
      </div>
    </div>
  );
};

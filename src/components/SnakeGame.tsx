import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(3500);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  
  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(prev => !prev);
        return;
      }

      if (!hasStarted || isPaused || gameOver) return;

      const { x, y } = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted, isPaused, gameOver]);

  useEffect(() => {
    if (!hasStarted || isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          if (score > highScore) setHighScore(score);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [hasStarted, isPaused, gameOver, food, generateFood, score, highScore]);

  return (
    <div className="flex items-center gap-[30px]">
      {/* Center: Game Viewport */}
      <div 
        className="relative w-[440px] h-[440px] bg-[#000] border-2 border-[#222] mx-auto grid p-[2px] shadow-[0_0_40px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(0,243,255,0.05)]"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i} 
              className={`
                w-full h-full
                ${isSnakeHead ? 'bg-[#fff] z-10 border border-[#000]' : ''}
                ${isSnakeBody ? 'bg-[#00f3ff] border border-[#000] shadow-[0_0_8px_#00f3ff]' : ''}
                ${isFood ? 'bg-[#ff00ff] rounded-full shadow-[0_0_12px_#ff00ff]' : ''}
              `}
            />
          );
        })}

        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            {gameOver ? (
              <>
                <h2 className="text-4xl font-digital text-[#ff00ff] uppercase tracking-widest mb-2 drop-shadow-[0_0_15px_rgba(255,0,255,0.8)] tear">CRITICAL_ERR_0x00</h2>
                <p className="text-[#00f3ff] font-sys mb-6">SYS_SCORE_VAL: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-2 bg-transparent border border-[#00f3ff] text-[#00f3ff] font-sys uppercase tracking-widest hover:bg-[#00f3ff] hover:text-black transition-all shadow-[0_0_15px_rgba(0,243,255,0.4)] cursor-pointer tear"
                >
                  REBOOT_SEQUENCE()
                </button>
              </>
            ) : !hasStarted ? (
              <button 
                onClick={resetGame}
                className="px-6 py-2 bg-transparent border border-[#ff00ff] text-[#ff00ff] font-sys uppercase tracking-widest hover:bg-[#ff00ff] hover:text-black transition-all shadow-[0_0_15px_rgba(255,0,255,0.4)] cursor-pointer tear"
              >
                INIT_GAME_ENGINE()
              </button>
            ) : (
              <div className="text-center">
                <h2 className="text-3xl font-digital text-[#39ff14] uppercase tracking-widest mb-6 drop-shadow-[0_0_15px_rgba(57,255,20,0.8)] tear">SYS_PAUSED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-2 bg-transparent border border-[#00f3ff] text-[#00f3ff] font-sys uppercase tracking-widest hover:bg-[#00f3ff] hover:text-black transition-all shadow-[0_0_15px_rgba(0,243,255,0.4)] cursor-pointer tear"
                >
                  RESUME_PROCESS()
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Sidebar: Stats */}
      <div className="flex flex-col gap-[40px] text-right w-[280px]">
        <div className="stat-block tear">
          <span className="text-[14px] font-sys uppercase text-[#666] block mb-[5px]">SYS_SCORE_VAL</span>
          <div className="font-digital text-[80px] leading-none text-[#39ff14]">{score}</div>
        </div>
        <div className="stat-block tear">
          <span className="text-[14px] font-sys uppercase text-[#666] block mb-[5px]">MAX_INT</span>
          <div className="font-digital text-[48px] leading-none text-[#ffffff]">
            {Math.max(score, highScore)}
          </div>
        </div>
        <div className="stat-block tear">
          <span className="text-[14px] font-sys uppercase text-[#666] block mb-[5px]">THREAT_LEVEL</span>
          <div className="font-digital text-[48px] leading-none text-[#ff00ff]">HYPER</div>
        </div>
        
        <div className="mt-6 text-[#666] font-sys text-[12px] text-right uppercase">
          INPUT_MATRIX:<br/>
          <span className="text-[#00f3ff]">WASD / ARROWS</span> TO NAVIGATE<br/>
          <span className="text-[#ff00ff]">SPACE</span> TO HALT
        </div>
      </div>
    </div>
  );
}

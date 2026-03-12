import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Square, Lock } from 'lucide-react';
import { formatTime, cn } from '../lib/utils';
import { useGameSound } from '../hooks/useGameSound';

interface FocusTimerProps {
  onComplete: (minutes: number) => void;
  onGiveUp: () => void;
}

const FULL_DASH_ARRAY = 283; // 2 * pi * 45
const DEFAULT_TIME = 25 * 60; // 25 minutes

export const FocusTimer: React.FC<FocusTimerProps> = ({ onComplete, onGiveUp }) => {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(DEFAULT_TIME);
  const endTimeRef = useRef<number | null>(null);
  
  const { playClick, playStart, playError } = useGameSound();

  // Handle accurate timer tick
  useEffect(() => {
    if (!isRunning || !endTimeRef.current) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.ceil((endTimeRef.current! - now) / 1000);

      if (diff <= 0) {
        setTimeLeft(0);
        setIsRunning(false);
        endTimeRef.current = null;
        onComplete(initialTime / 60);
      } else {
        setTimeLeft(diff);
      }
    }, 100); // Check more frequently than 1s to feel smoother

    return () => clearInterval(interval);
  }, [isRunning, initialTime, onComplete]);

  const toggleTimer = () => {
    if (isRunning) {
      // Pause logic (not really "pausing" time, but stopping the counter)
      // In a strict Pomodoro, pausing isn't usually allowed, but let's allow it for UX
      setIsRunning(false);
      endTimeRef.current = null; // Clear end time
      playClick();
    } else {
      // Start logic
      const now = Date.now();
      endTimeRef.current = now + timeLeft * 1000;
      setIsRunning(true);
      playStart();
    }
  };

  const handleStop = () => {
    if (isRunning || timeLeft !== initialTime) {
      playError();
      onGiveUp();
    }
  };

  const setDuration = (mins: number) => {
    if (isRunning) return;
    setInitialTime(mins * 60);
    setTimeLeft(mins * 60);
    playClick();
  };

  // Calculate circle progress
  const timeFraction = timeLeft / initialTime;
  const circleDashoffset = `${(FULL_DASH_ARRAY - (timeFraction * FULL_DASH_ARRAY)).toFixed(0)} 283`;

  return (
    <div className="flex flex-col items-center justify-center my-8">
      {/* Time Selection - Only visible when not running */}
      <div className={`flex gap-2 mb-8 transition-opacity duration-300 ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        {[15, 25, 45, 60].map((mins) => (
          <button
            key={mins}
            onClick={() => setDuration(mins)}
            className={cn(
              "px-3 py-1 rounded-lg font-bold text-sm transition-all border-b-4 active:border-b-0 active:translate-y-1",
              initialTime === mins * 60 
                ? "bg-game-purple border-purple-800 text-white" 
                : "bg-slate-700 border-slate-900 text-slate-400 hover:bg-slate-600"
            )}
          >
            {mins}m
          </button>
        ))}
      </div>

      <div className="relative w-64 h-64 md:w-80 md:h-80">
        {/* SVG Circle */}
        <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" viewBox="0 0 100 100">
          <circle
            className="text-slate-800 stroke-current"
            strokeWidth="8"
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
          ></circle>
          <circle
            className={cn(
              "stroke-current transition-all duration-1000 ease-linear",
              isRunning ? "text-game-purple" : "text-slate-600"
            )}
            strokeWidth="8"
            strokeLinecap="round"
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            strokeDasharray={FULL_DASH_ARRAY}
            strokeDashoffset={circleDashoffset}
          ></circle>
        </svg>

        {/* Time Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl md:text-7xl font-black tracking-tighter tabular-nums text-white">
            {formatTime(timeLeft)}
          </span>
          <span className={cn("text-sm font-bold uppercase tracking-widest mt-2", isRunning ? "text-emerald-400 animate-pulse" : "text-slate-500")}>
            {isRunning ? 'Focusing...' : 'Ready'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-10">
        <button
          onClick={handleStop}
          className="p-4 rounded-xl bg-slate-800 text-slate-400 hover:bg-red-500/20 hover:text-red-500 transition-colors border-2 border-transparent hover:border-red-500/50"
          title="Give Up"
        >
          <Square className="w-6 h-6 fill-current" />
        </button>

        <button
          onClick={toggleTimer}
          className={cn(
            "h-20 w-20 rounded-2xl flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-lg border-b-4",
            isRunning 
              ? "bg-game-gold border-yellow-600 text-yellow-900"
              : "bg-game-emerald border-emerald-700 text-emerald-900"
          )}
        >
          {isRunning ? (
             <Pause className="w-10 h-10 fill-current" />
          ) : (
             <Play className="w-10 h-10 fill-current ml-1" />
          )}
        </button>
      </div>
    </div>
  );
};
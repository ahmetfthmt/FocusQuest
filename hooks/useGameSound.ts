import { useCallback } from 'react';

// In a real production app, we would import audio files here
// import clickSfx from '../assets/click.mp3'; etc.

export const useGameSound = () => {
  // Simple synthesizer for sound effects since we can't upload assets
  const playTone = useCallback((freq: number, type: OscillatorType, duration: number) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.error("Audio context error", e);
    }
  }, []);

  const playClick = () => playTone(800, 'sine', 0.1);
  const playStart = () => {
    playTone(440, 'triangle', 0.1);
    setTimeout(() => playTone(880, 'triangle', 0.3), 100);
  };
  const playSuccess = () => {
    playTone(523.25, 'sine', 0.1); // C5
    setTimeout(() => playTone(659.25, 'sine', 0.1), 100); // E5
    setTimeout(() => playTone(783.99, 'sine', 0.4), 200); // G5
  };
  const playLevelUp = () => {
    // Fanfare simulation
    [440, 554, 659, 880].forEach((freq, i) => {
      setTimeout(() => playTone(freq, 'square', 0.2), i * 100);
    });
  };
  const playError = () => playTone(150, 'sawtooth', 0.3);
  
  const playRareGem = () => {
    try {
      const audio = new Audio('/assets/sounds/rare-gem.mp3');
      audio.play().catch(e => console.error("Audio play error", e));
    } catch (e) {
      console.error("Audio creation error", e);
    }
  };

  return { playClick, playStart, playSuccess, playLevelUp, playError, playRareGem };
};
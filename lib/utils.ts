import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const getAvatarByLevel = (level: number): string => {
  if (level < 6) return '🐣'; // Baby
  if (level < 16) return '🦅'; // Hunter
  if (level < 30) return '🦁'; // King
  return '🐉'; // Legend
};

export const getAvatarTitle = (level: number): string => {
  if (level < 6) return 'Novice Hatcher';
  if (level < 16) return 'Sky Hunter';
  if (level < 30) return 'Jungle King';
  return 'Mythic Legend';
};

export const calculateNextLevelXp = (currentLevel: number): number => {
  return currentLevel * 100;
};
import React from 'react';
import { useGameStore } from '../store/gameStore';
import { getAvatarByLevel, getAvatarTitle, calculateNextLevelXp } from '../lib/utils';
import { Shield, Zap, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

export const CharacterCard: React.FC = () => {
  const { level, currentXp } = useGameStore();
  const avatar = getAvatarByLevel(level);
  const title = getAvatarTitle(level);
  const xpNeeded = calculateNextLevelXp(level);
  const progress = Math.min((currentXp / xpNeeded) * 100, 100);

  return (
    <div className="bg-game-card border border-slate-700 p-6 rounded-2xl shadow-xl w-full max-w-md mx-auto relative overflow-hidden group">
      {/* Background glow effect */}
      {level >= 30 ? (
        <motion.div 
          className="absolute top-0 right-0 w-32 h-32 bg-game-purple/40 rounded-full blur-3xl -z-10"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <div className="absolute top-0 right-0 w-32 h-32 bg-game-purple/20 rounded-full blur-3xl -z-10 transition-all group-hover:bg-game-purple/30"></div>
      )}
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="text-6xl animate-float filter drop-shadow-lg cursor-default select-none transition-transform hover:scale-110">
            {avatar}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-game-dark border border-game-gold text-game-gold text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
            <span className="mr-1">Lvl</span> {level}
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
            {title}
            {level >= 30 && <Crown className="w-4 h-4 text-yellow-400" />}
          </h2>
          
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> XP</span>
            <span>{currentXp} / {xpNeeded}</span>
          </div>
          
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700 relative">
            <div 
              className="h-full bg-gradient-to-r from-game-purple to-pink-500 transition-all duration-700 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer effect on bar */}
              <div className="absolute top-0 left-0 bottom-0 right-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full -translate-x-full animate-[shimmer_2s_infinite]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between text-sm text-slate-300">
        <div className="flex items-center gap-2">
           <Shield className="w-4 h-4 text-emerald-400" /> 
           <span>Class: <span className="text-emerald-400 font-semibold">Focusmancer</span></span>
        </div>
      </div>
    </div>
  );
};
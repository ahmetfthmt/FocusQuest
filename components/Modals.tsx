import React, { useEffect, useRef } from 'react';
import { X, Lock, Share2, AlertTriangle, Gem, Coins, Sparkles, Music } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { cn, getAvatarByLevel } from '../lib/utils';
import canvasConfetti from 'https://cdn.skypack.dev/canvas-confetti';
import * as htmlToImage from 'html-to-image';

interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const ModalOverlay: React.FC<BaseModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- VICTORY MODAL ---

interface VictoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  xpGained: number;
  goldGained: number;
  gemFound: boolean;
  isLevelUp: boolean;
  newLevel: number;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ isOpen, onClose, xpGained, goldGained, gemFound, isLevelUp, newLevel }) => {
  const shareRef = useRef<HTMLDivElement>(null);
  const { level, totalFocusTime } = useGameStore();

  useEffect(() => {
    if (isOpen) {
      canvasConfetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#fbbf24', '#10b981']
      });
      
      if (isLevelUp) {
        setTimeout(() => {
          canvasConfetti({
             particleCount: 100,
             spread: 100,
             origin: { y: 0.6 },
             shapes: ['star'],
             colors: ['#FFE400', '#FFBD00', '#E89400', '#FFCA6C', '#FDFFB8']
          });
        }, 800);
      }
    }
  }, [isOpen, isLevelUp]);

  const handleShare = async () => {
    if (!shareRef.current) return;
    try {
      const dataUrl = await htmlToImage.toPng(shareRef.current);
      const link = document.createElement('a');
      link.download = 'focus-quest-glory.png';
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to generate image', err);
    }
  };

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose} title="Quest Complete!">
      <div className="text-center" ref={shareRef}>
        <div className="bg-slate-900 p-4 rounded-xl"> 
          {isLevelUp ? (
            <div className="mb-6 animate-bounce-slow">
              <span className="text-6xl">{getAvatarByLevel(newLevel)}</span>
              <h2 className="text-2xl font-black text-game-gold mt-2 uppercase drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">Level Up!</h2>
              <p className="text-game-gold/80 font-bold">You reached Level {newLevel}</p>
            </div>
          ) : (
            <div className="mb-6">
              <h2 className="text-2xl font-black text-white uppercase">Victory!</h2>
              <p className="text-slate-400">Focus session secured.</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
              <span className="block text-xs text-slate-500 uppercase font-bold">XP Gained</span>
              <span className="text-2xl font-bold text-game-purple">+{xpGained}</span>
            </div>
            <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
              <span className="block text-xs text-slate-500 uppercase font-bold">Gold Looted</span>
              <span className="text-2xl font-bold text-game-gold">+{goldGained}</span>
            </div>
          </div>
          
          {gemFound && (
             <div className="bg-emerald-900/30 border border-emerald-500/50 p-3 rounded-lg mb-6 flex items-center justify-center gap-2 animate-pulse-fast">
               <Gem className="w-5 h-5 text-emerald-400" />
               <span className="text-emerald-300 font-bold">Rare Gem Discovered!</span>
             </div>
          )}
          
          <div className="text-xs text-slate-600 mt-2">Total Focus: {Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m</div>
        </div>
      </div>

      <button 
        onClick={handleShare}
        className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95"
      >
        <Share2 className="w-4 h-4" /> Share Glory Card
      </button>
    </ModalOverlay>
  );
};

// --- SHOP MODAL ---

export const ShopModal: React.FC<Pick<BaseModalProps, 'isOpen' | 'onClose'>> = ({ isOpen, onClose }) => {
  const { gold, purchaseItem, inventory } = useGameStore();

  const items = [
    { id: 'theme-forest', name: 'Forest Theme', cost: 500, icon: <span className="text-2xl">🌲</span> },
    { id: 'sound-rain', name: 'Rain Sounds', cost: 800, icon: <span className="text-2xl">🌧️</span> },
    { id: 'lofi-pack', name: 'Lofi Chill Music Pack', cost: 750, icon: <Music className="w-6 h-6 text-indigo-400" /> },
    { id: 'ghost-mode', name: 'Ghost Mode', cost: 1500, icon: <span className="text-2xl">👻</span> },
    { id: 'legendary-pack', name: 'Legendary Box', cost: 9999, icon: <span className="text-2xl">🎁</span>, disabled: true },
  ];

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose} title="Merchant">
      <div className="flex justify-between items-center mb-6 bg-slate-950 p-3 rounded-lg border border-yellow-900/30">
        <span className="text-slate-400 text-sm">Your Wallet:</span>
        <div className="flex items-center gap-2 text-game-gold font-bold">
          <Coins className="w-4 h-4" /> {gold}
        </div>
      </div>

      <div className="space-y-3">
        {items.map(item => {
          const isOwned = inventory.includes(item.id);
          const canAfford = gold >= item.cost;
          
          return (
            <button
              key={item.id}
              disabled={isOwned || !canAfford || item.disabled}
              onClick={() => !item.disabled && purchaseItem(item.id, item.cost)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all",
                isOwned 
                  ? "bg-slate-800 border-emerald-900/50 opacity-50 cursor-default"
                  : canAfford && !item.disabled
                    ? "bg-slate-800 border-slate-700 hover:border-game-gold hover:bg-slate-700"
                    : "bg-slate-800/50 border-slate-800 opacity-60 cursor-not-allowed"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8">{item.icon}</div>
                <div className="text-left">
                  <div className="font-bold text-white flex items-center gap-2">
                    {item.name}
                    {isOwned && <span className="text-xs bg-emerald-900 text-emerald-400 px-2 py-0.5 rounded">OWNED</span>}
                  </div>
                  <div className="text-xs text-game-gold flex items-center gap-1">
                    {item.cost} Gold
                  </div>
                </div>
              </div>
              {item.disabled ? (
                <Lock className="w-4 h-4 text-slate-500" />
              ) : isOwned ? (
                 <span className="text-emerald-500">✔</span>
              ) : (
                <div className="bg-game-gold text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  BUY
                </div>
              )}
            </button>
          )
        })}
      </div>
    </ModalOverlay>
  );
};

// --- GIVE UP MODAL ---

interface GiveUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  potentialXp: number;
}

export const GiveUpModal: React.FC<GiveUpModalProps> = ({ isOpen, onClose, onConfirm, potentialXp }) => {
  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose} title="Wait!">
      <div className="text-center py-4">
        <div className="bg-red-500/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 animate-bounce">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">Are you giving up?</h3>
        <p className="text-slate-300 mb-6">
          If you stop now, you will lose <span className="text-red-400 font-bold underline">{potentialXp} XP</span> and break your streak.
        </p>

        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold border-b-4 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all"
          >
            Keep Focusing
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 py-3 rounded-xl font-bold transition-colors"
          >
            I Give Up
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
};
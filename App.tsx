import React, { useState, useEffect, useRef } from 'react';
import { useGameStore } from './store/gameStore';
import { CharacterCard } from './components/CharacterCard';
import { FocusTimer } from './components/FocusTimer';
import { VictoryModal, ShopModal, GiveUpModal } from './components/Modals';
import { Coins, ShoppingBag, Trophy, Flame, LogIn, LogOut, Info } from 'lucide-react';
import { useGameSound } from './hooks/useGameSound';
import { motion, useAnimation } from 'framer-motion';
import { FirebaseProvider } from './components/FirebaseProvider';
import { auth, loginWithGoogle, logout } from './hooks/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

const XP_PER_MINUTE = 10;
const GOLD_PER_MINUTE = 5;

const GoldCounter = ({ gold }: { gold: number }) => {
  const controls = useAnimation();
  const prevGold = useRef(gold);

  useEffect(() => {
    if (gold > prevGold.current) {
      controls.start({
        y: [0, -5, 0],
        scale: [1, 1.1, 1],
        filter: ['brightness(1)', 'brightness(1.5)', 'brightness(1)'],
        transition: { duration: 0.4 }
      });
    }
    prevGold.current = gold;
  }, [gold, controls]);

  return (
    <motion.div animate={controls} className="flex items-center gap-1 text-game-gold">
      <Coins className="w-4 h-4 fill-current group-hover:rotate-12 transition-transform" />
      <span className="font-bold">{gold}</span>
    </motion.div>
  );
};

function App() {
  const [showShop, setShowShop] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [showGiveUp, setShowGiveUp] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);
  
  // Victory State
  const [sessionStats, setSessionStats] = useState({ xp: 0, gold: 0, gem: false, levelUp: false, newLevel: 0 });

  const { 
    gold, 
    streak, 
    addXp, 
    addGold, 
    addGem, 
    incrementStreak, 
    resetStreak,
    recordSession 
  } = useGameStore();

  const { playSuccess, playLevelUp, playRareGem } = useGameSound();

  const handleComplete = (minutes: number) => {
    // Game Logic
    const xpEarned = Math.floor(minutes * XP_PER_MINUTE);
    const goldEarned = Math.floor(minutes * GOLD_PER_MINUTE);
    const gemRoll = Math.random() < 0.2; // 20% chance

    const { leveledUp, newLevel } = addXp(xpEarned);
    addGold(goldEarned);
    if (gemRoll) {
      addGem();
      playRareGem();
    }
    incrementStreak();
    recordSession(minutes);

    // Audio
    if (leveledUp) {
      playLevelUp();
    } else {
      playSuccess();
    }

    // Update Modal State
    setSessionStats({
      xp: xpEarned,
      gold: goldEarned,
      gem: gemRoll,
      levelUp: leveledUp,
      newLevel: newLevel
    });
    setShowVictory(true);
  };

  const handleGiveUpAttempt = () => {
    setShowGiveUp(true);
  };

  const confirmGiveUp = () => {
    resetStreak();
    setShowGiveUp(false);
  };

  return (
    <FirebaseProvider>
      <div className="min-h-screen bg-game-dark flex flex-col font-sans">
        {/* Header */}
        <header className="px-6 py-4 flex justify-between items-center bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 border-b border-slate-800">
          <div className="flex items-center gap-2">
             <div className="bg-orange-500/10 p-2 rounded-lg border border-orange-500/20">
               <Flame className="w-5 h-5 text-orange-500 fill-current animate-pulse" />
             </div>
             <div>
               <span className="text-xs text-slate-400 block font-bold uppercase">Streak</span>
               <span className="text-white font-bold">{streak} Days</span>
             </div>
          </div>

          <div className="flex items-center gap-4">
            <div 
              onClick={() => setShowShop(true)}
              className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-full cursor-pointer transition-colors border border-slate-700 hover:border-game-gold group"
            >
              <GoldCounter gold={gold} />
              <div className="w-px h-4 bg-slate-600"></div>
              <ShoppingBag className="w-4 h-4 text-slate-400 group-hover:text-white" />
            </div>

            {user ? (
              <button 
                onClick={logout}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-full border border-slate-700 transition-colors text-sm font-bold text-slate-300"
                title="Logout"
              >
                <img src={user.photoURL || ''} alt="Avatar" className="w-6 h-6 rounded-full" />
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={loginWithGoogle}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-full border border-indigo-500 transition-colors text-sm font-bold text-white shadow-[0_0_15px_rgba(79,70,229,0.3)]"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Arena */}
        <main className="flex-1 max-w-lg mx-auto w-full p-6 flex flex-col">
          {!user && (
            <div className="mb-4 bg-slate-800/80 border border-slate-700 rounded-xl p-3 flex items-start gap-3 text-sm text-slate-300">
              <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <p>
                <strong className="text-white block mb-1">Offline Mode Active</strong>
                Your progress is currently saved only on this device. <button onClick={loginWithGoogle} className="text-indigo-400 hover:text-indigo-300 underline font-semibold">Log in with Google</button> to save your adventure to the cloud!
              </p>
            </div>
          )}

          <div className="mt-4 mb-8">
             <CharacterCard />
          </div>

        <FocusTimer 
          onComplete={handleComplete}
          onGiveUp={handleGiveUpAttempt}
        />

          <div className="mt-auto text-center text-slate-500 text-sm py-6">
            <p>FocusQuest v1.0 • {user ? 'Cloud Sync Active' : 'Offline Mode Active'}</p>
          </div>
        </main>

        {/* Modals */}
        <ShopModal isOpen={showShop} onClose={() => setShowShop(false)} />
        
        <VictoryModal 
          isOpen={showVictory} 
          onClose={() => setShowVictory(false)}
          xpGained={sessionStats.xp}
          goldGained={sessionStats.gold}
          gemFound={sessionStats.gem}
          isLevelUp={sessionStats.levelUp}
          newLevel={sessionStats.newLevel}
        />

        <GiveUpModal 
          isOpen={showGiveUp} 
          onClose={() => setShowGiveUp(false)} 
          onConfirm={confirmGiveUp}
          potentialXp={250} // Hardcoded estimation for the fear factor
        />
      </div>
    </FirebaseProvider>
  );
}

export default App;
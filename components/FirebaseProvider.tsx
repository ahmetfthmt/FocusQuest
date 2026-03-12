import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../hooks/firebase';
import { useGameStore } from '../store/gameStore';

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthReady, setIsAuthReady] = useState(false);
  const setState = useGameStore((state) => state.setState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        try {
          const docSnap = await getDoc(userRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setState({
              level: data.level ?? 1,
              currentXp: data.currentXp ?? 0,
              gold: data.gold ?? 0,
              gems: data.gems ?? 0,
              streak: data.streak ?? 0,
              inventory: data.inventory ?? ['default-theme'],
              totalFocusTime: data.totalFocusTime ?? 0,
              isGhostModeActive: data.isGhostModeActive ?? false,
            });
          } else {
            const state = useGameStore.getState();
            await setDoc(userRef, {
              level: state.level,
              currentXp: state.currentXp,
              gold: state.gold,
              gems: state.gems,
              streak: state.streak,
              inventory: state.inventory,
              totalFocusTime: state.totalFocusTime,
              isGhostModeActive: state.isGhostModeActive,
              uid: user.uid,
            });
          }
        } catch (e) {
          console.error("Error fetching user data", e);
        }
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, [setState]);

  useEffect(() => {
    if (!isAuthReady) return;

    const unsubscribe = useGameStore.subscribe((state) => {
      const user = auth.currentUser;
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        setDoc(userRef, {
          level: state.level,
          currentXp: state.currentXp,
          gold: state.gold,
          gems: state.gems,
          streak: state.streak,
          inventory: state.inventory,
          totalFocusTime: state.totalFocusTime,
          isGhostModeActive: state.isGhostModeActive,
          uid: user.uid,
        }, { merge: true }).catch(e => console.error("Error syncing to Firebase", e));
      }
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  return <>{children}</>;
};

'use client';

import { useState } from 'react';
import { 
  useFirebase, 
  useUser as useFirebaseUser, 
  UserHookResult 
} from '@/firebase/provider';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut,
  updateProfile,
  User,
} from 'firebase/auth';

type AuthResult = {
  user: User;
}

export const useAuth = () => {
  const { auth } = useFirebase();
  const { user, isUserLoading, userError } = useFirebaseUser();
  const [loading, setLoading] = useState(false);

  const signUp = async (email: string, password: string): Promise<AuthResult> => {
    if (!auth) throw new Error("Firebase Auth is not initialized.");
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return { user: userCredential.user };
    } catch (error) {
      setLoading(false);
      throw error;
    } finally {
      // The onAuthStateChanged listener will handle the final loading state.
    }
  };

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    if (!auth) throw new Error("Firebase Auth is not initialized.");
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { user: userCredential.user };
    } catch (error) {
      setLoading(false);
      throw error;
    } finally {
      // The onAuthStateChanged listener will handle the final loading state.
    }
  };

  const signOut = async (): Promise<void> => {
    if (!auth) throw new Error("Firebase Auth is not initialized.");
    setLoading(true);
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      setLoading(false);
      throw error;
    }
    // Loading state will be reset by onAuthStateChanged
  };

  const updateUserProfile = async (displayName: string) => {
    if (!auth || !auth.currentUser) throw new Error("User not authenticated.");
    setLoading(true);
    try {
      await updateProfile(auth.currentUser, { displayName });
    } catch (error) {
      setLoading(false);
      throw error;
    } finally {
      setLoading(false);
    }
  };
  
  // Combine the local loading state with Firebase's user loading state
  const combinedLoading = loading || isUserLoading;

  return { 
    user, 
    loading: combinedLoading, 
    error: userError, 
    signUp, 
    signIn, 
    signOut,
    updateUserProfile,
  };
};

import { useCallback, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  isAllowedEmail,
  isFirebaseConfigured,
  isLocalhostDemo,
} from '../firebase/config';

export interface AuthUser {
  email: string;
  displayName: string;
  photoURL: string | null;
  isDemo?: boolean;
}

export interface UseAuthResult {
  user: AuthUser | null;
  loading: boolean;
  unauthorizedEmail: string | null;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const DEMO_USER: AuthUser = {
  email: 'demo@example.com',
  displayName: 'Mike (Local Preview)',
  photoURL: null,
  isDemo: true,
};

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<AuthUser | null>(
    isLocalhostDemo ? DEMO_USER : null
  );
  const [loading, setLoading] = useState<boolean>(
    isFirebaseConfigured && !isLocalhostDemo
  );
  const [unauthorizedEmail, setUnauthorizedEmail] = useState<string | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLocalhostDemo) {
      setUser(DEMO_USER);
      setLoading(false);
      return;
    }

    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (fbUser: User | null) => {
      if (!fbUser) {
        setUser(null);
        setUnauthorizedEmail(null);
        setLoading(false);
        return;
      }

      if (!fbUser.emailVerified || !isAllowedEmail(fbUser.email)) {
        setUser(null);
        setUnauthorizedEmail(fbUser.email ?? 'Unknown account');
        setLoading(false);
        return;
      }

      setUnauthorizedEmail(null);
      setUser({
        email: fbUser.email!,
        displayName:
          fbUser.displayName ??
          (fbUser.email?.toLowerCase().includes('holly') ? 'Holly' : 'Mike'),
        photoURL: fbUser.photoURL,
      });
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setError(null);
    if (isLocalhostDemo) {
      setUser(DEMO_USER);
      return;
    }
    if (!auth) {
      setError('Firebase is not configured. Check your environment settings.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') return;
      if (code === 'auth/unauthorized-domain') {
        setError(
          'This domain is not authorized for Google Sign-In in Firebase Authentication settings.'
        );
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.'
      );
    }
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    setUnauthorizedEmail(null);
    if (isLocalhostDemo) {
      setUser(null);
      return;
    }
    if (auth) {
      await firebaseSignOut(auth);
    }
  }, []);

  return {
    user,
    loading,
    unauthorizedEmail,
    error,
    signInWithGoogle,
    signOut,
  };
}

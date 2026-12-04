import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../config/firebase';
import { authService } from '../services/authService';

const AuthContext = createContext(null);
const TOKEN_KEY = 'skillforge_token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistSession = useCallback((token, userData) => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    setUser(userData);
  }, []);

  const clearSession = useCallback(async () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    if (auth?.currentUser) {
      try {
        await signOut(auth);
      } catch {
        // Ignore firebase signout error
      }
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const data = await authService.getMe();
      setUser(data.user);
      return data.user;
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    persistSession(data.token, data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    persistSession(data.token, data.user);
    return data;
  };

  const loginWithGoogleFirebase = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      throw new Error('Firebase Auth is not configured in environment variables.');
    }
    const result = await signInWithPopup(auth, googleProvider);
    const idToken = await result.user.getIdToken();
    const data = await authService.firebaseLogin(idToken);
    persistSession(data.token, data.user);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        loginWithGoogleFirebase,
        logout: clearSession,
        refreshUser,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
};

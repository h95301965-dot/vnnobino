import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  toggleAdminMode: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  authError: string | null;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [manualAdminOverride, setManualAdminOverride] = useState<boolean>(() => {
    return localStorage.getItem('vnnobino_admin_mode') === 'true';
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Check if user is designated admin or manual override
        const adminEmail = 'vietnam27042008@gmail.com';
        const isUserAdmin = currentUser.email === adminEmail || manualAdminOverride;
        
        setUserProfile({
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Độc giả VNNOBINO',
          photoURL: currentUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${currentUser.displayName || currentUser.email || 'User'}`,
          isAdmin: isUserAdmin
        });
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [manualAdminOverride]);

  const toggleAdminMode = () => {
    const nextState = !manualAdminOverride;
    setManualAdminOverride(nextState);
    localStorage.setItem('vnnobino_admin_mode', String(nextState));
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        isAdmin: nextState || user?.email === 'vietnam27042008@gmail.com'
      });
    }
  };

  const loginWithGoogle = async () => {
    try {
      setAuthError(null);
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      console.error('Google Sign In Error:', err);
      const errorMsg = err instanceof Error ? err.message : 'Không thể đăng nhập bằng Google. Vui lòng thử lại.';
      setAuthError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    try {
      setAuthError(null);
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err: unknown) {
      console.error('Email Sign In Error:', err);
      const errorMsg = err instanceof Error ? err.message : 'Đăng nhập thất bại. Kiểm tra lại email hoặc mật khẩu.';
      setAuthError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const registerWithEmail = async (email: string, pass: string, name: string) => {
    try {
      setAuthError(null);
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: name,
          photoURL: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`
        });
        // Force refresh user profile
        setUser({ ...userCredential.user, displayName: name });
      }
    } catch (err: unknown) {
      console.error('Registration Error:', err);
      const errorMsg = err instanceof Error ? err.message : 'Đăng ký tài khoản thất bại. Vui lòng thử lại.';
      setAuthError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserProfile(null);
    } catch (err) {
      console.error('Sign Out Error:', err);
    }
  };

  const clearAuthError = () => setAuthError(null);

  const isAdmin = Boolean(userProfile?.isAdmin || (user?.email === 'vietnam27042008@gmail.com') || manualAdminOverride);

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        isAdmin,
        toggleAdminMode,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        logout,
        authError,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

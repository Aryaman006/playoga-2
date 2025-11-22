import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { trackUTMParams, getStoredUTMParams } from '@/lib/utm';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, displayName?: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Track UTM parameters on mount
    trackUTMParams();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signup = async (email: string, password: string, displayName?: string) => {
    const utmParams = getStoredUTMParams();
    
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update profile with display name if provided
    if (displayName && userCredential.user) {
      await updateProfile(userCredential.user, { displayName });
    }

    // Log signup event with UTM parameters
    if (utmParams) {
      console.log('User signed up with UTM params:', utmParams);
      // You can send this to your analytics service
    }
  };

  const login = async (email: string, password: string) => {
    const utmParams = getStoredUTMParams();
    
    await signInWithEmailAndPassword(auth, email, password);

    // Log login event with UTM parameters
    if (utmParams) {
      console.log('User logged in with UTM params:', utmParams);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const utmParams = getStoredUTMParams();
    
    await signInWithPopup(auth, provider);

    if (utmParams) {
      console.log('User logged in with Google and UTM params:', utmParams);
    }
  };

  const loginWithFacebook = async () => {
    const provider = new FacebookAuthProvider();
    const utmParams = getStoredUTMParams();
    
    await signInWithPopup(auth, provider);

    if (utmParams) {
      console.log('User logged in with Facebook and UTM params:', utmParams);
    }
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    loginWithGoogle,
    loginWithFacebook,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

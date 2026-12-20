import { useState, createContext, useContext, ReactNode } from 'react';

export interface MockAuthUser {
  id: string;
  email: string;
  fullName: string;
}

interface AuthContextType {
  user: MockAuthUser | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signInDemoAdmin: () => void;
  signOut: () => Promise<void>;
}

const AUTH_STORAGE_KEY = 'sd_cerah_mock_auth';

function loadAuthUser(): MockAuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MockAuthUser) : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockAuthUser | null>(loadAuthUser);

  const persistUser = (nextUser: MockAuthUser | null) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage failures in mockup mode
    }
  };

  const signIn = async (email: string, _password: string) => {
    const namePart = email.split('@')[0] || 'Admin Sekolah';
    persistUser({
      id: 'demo-admin-1',
      email,
      fullName: namePart.charAt(0).toUpperCase() + namePart.slice(1),
    });
    return { error: null };
  };

  const signUp = async (email: string, _password: string, fullName: string) => {
    persistUser({
      id: `demo-user-${Date.now()}`,
      email,
      fullName: fullName || 'Pengguna Baru',
    });
    return { error: null };
  };

  const signInDemoAdmin = () => {
    persistUser({
      id: 'demo-admin-1',
      email: 'admin@sdcerahnusantara.sch.id',
      fullName: 'Drs. Ahmad Sudirman, M.Pd.',
    });
  };

  const signOut = async () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: false,
        isAdmin: !!user,
        signIn,
        signUp,
        signInDemoAdmin,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

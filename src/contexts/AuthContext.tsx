import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
  id: string;
  full_name: string;
  user_type: 'guest' | 'host';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (fullName: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing demo session
    const storedUser = localStorage.getItem('demo_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('demo_user');
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (fullName: string, password: string) => {
    try {
      // Demo authentication logic
      const isValidLogin = (
        (fullName === 'John Doe' && password === 'password123') ||
        (fullName === 'Jane Doe' && password === 'password321')
      );

      if (!isValidLogin) {
        return { error: { message: 'Invalid username or password' } };
      }

      const user: User = {
        id: fullName === 'John Doe' ? '550e8400-e29b-41d4-a716-446655440001' : '550e8400-e29b-41d4-a716-446655440002',
        full_name: fullName,
        user_type: fullName === 'John Doe' ? 'guest' : 'host'
      };

      localStorage.setItem('demo_user', JSON.stringify(user));
      setUser(user);
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('demo_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      signIn,
      signOut,
    }}>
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
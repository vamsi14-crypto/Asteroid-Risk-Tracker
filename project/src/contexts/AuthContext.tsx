import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('asteroid_tracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('asteroid_tracker_users') || '[]');
    const foundUser = users.find((u: any) => u.username === username);

    if (!foundUser || foundUser.password !== password) {
      throw new Error('Invalid username or password');
    }

    const userData: User = {
      id: foundUser.id,
      username: foundUser.username,
      email: foundUser.email,
      fullName: foundUser.fullName,
      createdAt: foundUser.createdAt,
      lastLogin: new Date().toISOString(),
      preferences: foundUser.preferences || {
        notifications: true,
        alertThreshold: 'medium'
      }
    };

    foundUser.lastLogin = userData.lastLogin;
    localStorage.setItem('asteroid_tracker_users', JSON.stringify(users));
    localStorage.setItem('asteroid_tracker_user', JSON.stringify(userData));
    setUser(userData);
  };

  const signup = async (username: string, email: string, password: string, fullName: string) => {
    const users = JSON.parse(localStorage.getItem('asteroid_tracker_users') || '[]');

    if (users.find((u: any) => u.username === username)) {
      throw new Error('Username already exists');
    }

    if (users.find((u: any) => u.email === email)) {
      throw new Error('Email already exists');
    }

    const newUser = {
      id: crypto.randomUUID(),
      username,
      email,
      password,
      fullName,
      createdAt: new Date().toISOString(),
      lastLogin: null,
      preferences: {
        notifications: true,
        alertThreshold: 'medium'
      }
    };

    users.push(newUser);
    localStorage.setItem('asteroid_tracker_users', JSON.stringify(users));

    const userData: User = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      fullName: newUser.fullName,
      createdAt: newUser.createdAt,
      lastLogin: newUser.lastLogin,
      preferences: newUser.preferences
    };

    localStorage.setItem('asteroid_tracker_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('asteroid_tracker_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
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

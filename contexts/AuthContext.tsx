import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  register: (name: string, email: string, role: Role) => void;
  logout: () => void;
  incrementWallet: (amount: number) => void;
  updateUser: (data: Partial<User>) => void;
  deleteAccount: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string) => {
    // Mock login logic
    const name = email.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    
    // Assign a mock role if not registered, default to 'buyer'
    let role: Role = 'buyer';
    if (email.includes('revisor')) role = 'revisor';
    if (email.includes('seller')) role = 'seller';

    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: capitalizedName,
      email: email,
      role: role,
      wallet: 0
    });
  };

  const register = (name: string, email: string, role: Role) => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      role: role,
      wallet: 0
    });
  };

  const logout = () => {
    setUser(null);
  };

  const incrementWallet = (amount: number) => {
      if (user) {
          setUser({ ...user, wallet: user.wallet + amount });
      }
  };

  const updateUser = (data: Partial<User>) => {
      if (user) {
          setUser({ ...user, ...data });
      }
  };

  const deleteAccount = () => {
      setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
        user, 
        isAuthenticated: !!user, 
        login, 
        register, 
        logout, 
        incrementWallet,
        updateUser,
        deleteAccount
    }}>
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
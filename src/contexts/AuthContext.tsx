import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export type UserRole = 'super_admin' | 'school_admin' | 'teacher' | 'student' | null;

export interface AuthContextType {
  currentRole: UserRole;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  getRoleDisplayName: () => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const roleDisplayNames: Record<Exclude<UserRole, null>, string> = {
  super_admin: 'Super Admin',
  school_admin: 'School Admin',
  teacher: 'Teacher',
  student: 'Student',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>(null);
  const navigate = useNavigate();

  const login = (role: UserRole) => {
    setCurrentRole(role);
    navigate('/dashboard');
  };

  const logout = () => {
    setCurrentRole(null);
    navigate('/');
  };

  const getRoleDisplayName = () => {
    if (!currentRole) return 'Guest';
    return roleDisplayNames[currentRole];
  };

  const isAuthenticated = currentRole !== null;

  return (
    <AuthContext.Provider value={{ currentRole, isAuthenticated, login, logout, getRoleDisplayName }}>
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

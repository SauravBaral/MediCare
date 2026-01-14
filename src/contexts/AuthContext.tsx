import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
  'admin@medicare.com': {
    id: 'admin1',
    email: 'admin@medicare.com',
    password: 'admin123',
    role: 'admin',
    firstName: 'System',
    lastName: 'Administrator',
    phone: '+977-9800000000',
    createdAt: new Date('2020-01-01'),
    isActive: true,
  },
  'doctor@medicare.com': {
    id: 'd1',
    email: 'doctor@medicare.com',
    password: 'doctor123',
    role: 'doctor',
    firstName: 'Dr. Anil',
    lastName: 'Shrestha',
    phone: '+977-9841111111',
    createdAt: new Date('2020-01-01'),
    isActive: true,
  },
  'receptionist@medicare.com': {
    id: 'r1',
    email: 'receptionist@medicare.com',
    password: 'reception123',
    role: 'receptionist',
    firstName: 'Kamala',
    lastName: 'Devi',
    phone: '+977-9855555555',
    createdAt: new Date('2021-01-01'),
    isActive: true,
  },
  'patient@medicare.com': {
    id: 'p1',
    email: 'patient@medicare.com',
    password: 'patient123',
    role: 'patient',
    firstName: 'Ram',
    lastName: 'Sharma',
    phone: '+977-9841234567',
    createdAt: new Date('2024-01-15'),
    isActive: true,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = mockUsers[email.toLowerCase()];
    
    if (mockUser && mockUser.password === password && mockUser.role === role) {
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      isLoading,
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

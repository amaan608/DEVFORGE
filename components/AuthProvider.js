'use client';

import { createContext, useContext, useState } from 'react';

// Mock Auth Context for Level 4 (will be replaced with NextAuth in Level 5)
const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  // Mock user session
  const [user] = useState({
    id: '1',
    name: 'User Name',
    email: 'user@example.com'
  });

  const value = {
    user,
    isAuthenticated: true,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

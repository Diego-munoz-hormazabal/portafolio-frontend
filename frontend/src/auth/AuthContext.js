import { createContext } from 'react';

// Contexto global de autenticación (lo provee <AuthProvider> y se lee con useAuth())
export const AuthContext = createContext(null);

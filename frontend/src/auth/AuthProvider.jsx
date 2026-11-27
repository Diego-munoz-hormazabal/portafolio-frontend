import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { clearSession, getExpiration, loadSession, saveSession } from './session';
import { setUnauthorizedHandler } from '../services/api';
import { authService } from '../services';

// Se renueva el token 2 minutos antes de que expire
const MARGEN_RENOVACION_MS = 2 * 60 * 1000;

/**
 * Maneja la sesión de toda la app con Context API:
 *  - Al cargar la página recupera la sesión guardada en localStorage (persistencia).
 *  - login / register: llaman a la API y guardan { token, username, rol }.
 *  - Renovación: antes de que el JWT expire, pide uno nuevo a /api/auth/refresh.
 *  - logout: borra la sesión.
 *  - Si la API responde 401 (token expirado o inválido), cierra la sesión automáticamente.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession());
  const [aviso, setAviso] = useState('');

  const guardar = (data) => {
    const nueva = { token: data.token, username: data.username, rol: data.rol };
    saveSession(nueva);
    setSession(nueva);
    setAviso('');
    return nueva;
  };

  const login = async (username, password) => guardar(await authService.login(username, password));

  const register = async (username, password) => guardar(await authService.register(username, password));

  const logout = (motivo = '') => {
    clearSession();
    setSession(null);
    setAviso(motivo);
  };

  // Renovación automática del token antes de que expire
  useEffect(() => {
    if (!session) return undefined;
    const espera = Math.max(getExpiration(session.token) - Date.now() - MARGEN_RENOVACION_MS, 0);
    const timer = setTimeout(async () => {
      try {
        const data = await authService.refresh();
        const nueva = { token: data.token, username: data.username, rol: data.rol };
        saveSession(nueva);
        setSession(nueva);
      } catch {
        clearSession();
        setSession(null);
        setAviso('Tu sesión expiró. Vuelve a iniciar sesión.');
      }
    }, espera);
    return () => clearTimeout(timer);
  }, [session]);

  // Si el backend responde 401 teniendo sesión -> cerrar sesión y avisar
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      setSession(null);
      setAviso('Tu sesión expiró. Vuelve a iniciar sesión.');
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const value = {
    session,
    usuario: session?.username,
    rol: session?.rol,
    isAuthenticated: session !== null,
    isAdmin: session?.rol === 'ADMIN',
    hasRole: (...roles) => session !== null && roles.includes(session.rol),
    login,
    register,
    logout,
    aviso,
    limpiarAviso: () => setAviso(''),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

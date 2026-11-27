/**
 * Gestión de la sesión en el navegador (localStorage).
 *
 * Qué se guarda: { token, username, rol }
 *  - NUNCA se guarda la contraseña.
 *  - El token tiene fecha de expiración ("exp"); si ya venció, la sesión se borra.
 *  - El rol solo sirve para mostrar/ocultar opciones en la interfaz:
 *    la seguridad real la aplica el backend validando el JWT en cada petición.
 */
export const SESSION_KEY = 'portafolio_session';

/** Lee los datos (payload) del JWT. La firma la valida el backend, no el frontend. */
export function decodeJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}

/** Fecha de expiración del token en milisegundos (0 si no es válido). */
export function getExpiration(token) {
  const payload = decodeJwt(token);
  return payload?.exp ? payload.exp * 1000 : 0;
}

export function isTokenExpired(token) {
  return getExpiration(token) <= Date.now();
}

export function saveSession({ token, username, rol }) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ token, username, rol }));
}

/** Devuelve la sesión si existe y no ha expirado; si expiró la borra y devuelve null. */
export function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!session?.token || isTokenExpired(session.token)) {
      clearSession();
      return null;
    }
    return session;
  } catch {
    clearSession();
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

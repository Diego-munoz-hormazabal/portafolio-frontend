import { SESSION_KEY } from '../auth/session';

/** Crea un JWT falso (sin firma real) con el payload indicado, para pruebas del frontend. */
export function crearTokenFalso({ sub = 'admin', rol = 'ADMIN', expEnSegundos = 3600 } = {}) {
  const b64url = (obj) =>
    btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const exp = Math.floor(Date.now() / 1000) + expEnSegundos;
  return `${b64url({ alg: 'HS256' })}.${b64url({ sub, rol, exp })}.firma`;
}

export function guardarSesionFalsa(rol = 'ADMIN', username = rol === 'ADMIN' ? 'admin' : 'user') {
  const token = crearTokenFalso({ sub: username, rol });
  localStorage.setItem(SESSION_KEY, JSON.stringify({ token, username, rol }));
  return token;
}

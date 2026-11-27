import axios from 'axios';
import { API_URL } from '../config/sitio';
import { loadSession } from '../auth/session';

/**
 * Cliente HTTP con axios. TODAS las llamadas al backend pasan por aquí.
 *  - Instancia con baseURL = API_URL (http://localhost:8080/api por defecto).
 *  - Interceptor de REQUEST: si hay sesión, agrega "Authorization: Bearer <token>".
 *  - Interceptor de RESPONSE: convierte los errores { error } del backend en ApiError y,
 *    si llega un 401 teniendo sesión (token expirado/inválido), avisa al AuthProvider
 *    para cerrar la sesión automáticamente.
 */
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

export const http = axios.create({
  baseURL: API_URL,
  headers: { Accept: 'application/json' },
  timeout: 15000,
});

// Antes de cada petición: adjuntar el JWT (salvo en login/registro)
http.interceptors.request.use((config) => {
  if (config.conToken !== false) {
    const session = loadSession();
    if (session) config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

// Después de cada respuesta: manejo uniforme de errores
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new ApiError(0, 'No se pudo conectar con el servidor. ¿Está corriendo el backend en el puerto 8080?'),
      );
    }
    const { status, data } = error.response;
    const mensaje = data?.error || `Error ${status}`;
    const enviabaToken = Boolean(error.config?.headers?.Authorization);
    if (status === 401 && enviabaToken && onUnauthorized) onUnauthorized(mensaje);
    return Promise.reject(new ApiError(status, mensaje));
  },
);

/**
 * Atajo usado por los servicios: apiFetch('/noticias', { method: 'POST', body: {...} })
 * Devuelve directamente el JSON de la respuesta (o null si es 204 No Content).
 */
export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  const response = await http.request({ url: path, method, data: body, conToken: auth });
  return response.status === 204 ? null : response.data;
}

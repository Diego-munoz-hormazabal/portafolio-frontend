import { apiFetch } from './api';

// ----- Autenticación (/api/auth) -----
export const authService = {
  login: (username, password) =>
    apiFetch('/auth/login', { method: 'POST', body: { username, password }, auth: false }),
  register: (username, password) =>
    apiFetch('/auth/register', { method: 'POST', body: { username, password }, auth: false }),
  me: () => apiFetch('/auth/me'),
  refresh: () => apiFetch('/auth/refresh', { method: 'POST' }),
};

// ----- Noticias (/api/noticias) -----
export const noticiasService = {
  listar: (categoria) =>
    apiFetch(categoria ? `/noticias?categoria=${encodeURIComponent(categoria)}` : '/noticias'),
  categorias: () => apiFetch('/noticias/categorias'),
  obtener: (id) => apiFetch(`/noticias/${id}`),
  crear: (noticia) => apiFetch('/noticias', { method: 'POST', body: noticia }),
  actualizar: (id, noticia) => apiFetch(`/noticias/${id}`, { method: 'PUT', body: noticia }),
  eliminar: (id) => apiFetch(`/noticias/${id}`, { method: 'DELETE' }),
};

// ----- Proyectos (/api/proyectos) -----
export const proyectosService = {
  listar: () => apiFetch('/proyectos'),
  obtener: (id) => apiFetch(`/proyectos/${id}`),
  crear: (proyecto) => apiFetch('/proyectos', { method: 'POST', body: proyecto }),
  actualizar: (id, proyecto) => apiFetch(`/proyectos/${id}`, { method: 'PUT', body: proyecto }),
  eliminar: (id) => apiFetch(`/proyectos/${id}`, { method: 'DELETE' }),
};

// ----- Mensajes de contacto (/api/mensajes) -----
export const mensajesService = {
  enviar: (mensaje) => apiFetch('/mensajes', { method: 'POST', body: mensaje }),
  mios: () => apiFetch('/mensajes/mios'),
  listar: () => apiFetch('/mensajes'),
  eliminar: (id) => apiFetch(`/mensajes/${id}`, { method: 'DELETE' }),
};

// ----- Usuarios (/api/usuarios) - solo ADMIN -----
export const usuariosService = {
  listar: () => apiFetch('/usuarios'),
  cambiarRol: (id, rol) => apiFetch(`/usuarios/${id}/rol`, { method: 'PUT', body: { rol } }),
  eliminar: (id) => apiFetch(`/usuarios/${id}`, { method: 'DELETE' }),
};

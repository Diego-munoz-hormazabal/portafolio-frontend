// Ruta base donde Vite publica la carpeta public/ ('/' en desarrollo)
const BASE = import.meta.env.BASE_URL || '/';

// Datos personales que se muestran en el portafolio (edítalos a tu gusto)
export const SITIO = {
  nombre: 'Javier',
  // Nombre del sitio que se muestra en el menú y en la pestaña del navegador
  titulo: 'Portafolio Javier',
  descripcion: 'Estudiante de Informática Duoc UC | Desarrollo Full Stack',
  // [COMPLETAR] Enlace de ejemplo: reemplázalo por el GitHub real del dueño del portafolio
  github: 'https://github.com',
  // [COMPLETAR] foto de ejemplo (Unsplash): reemplázala por tu foto si quieres
  foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250',
  // Video de presentación: archivo propio en public/video (grabado con e2e/grabar-video.mjs)
  // con subtítulos .vtt. También acepta un enlace de YouTube, por ejemplo:
  // 'https://www.youtube.com/watch?v=XXXXXXXXXXX' (en ese caso, subtitulos queda sin uso).
  video: `${BASE}video/demo-portafolio.webm`,
  subtitulosVideo: `${BASE}video/demo-portafolio.vtt`,
};

// URL base de la API REST (Spring Boot). Se puede cambiar con VITE_API_URL en un archivo .env
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

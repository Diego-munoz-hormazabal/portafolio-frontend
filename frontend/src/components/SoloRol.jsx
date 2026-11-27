import { useAuth } from '../auth/useAuth';

/**
 * Muestra su contenido solo si el usuario tiene alguno de los roles indicados.
 * Ej: <SoloRol roles={['ADMIN']}><button>Eliminar</button></SoloRol>
 */
function SoloRol({ roles, children, fallback = null }) {
  const { hasRole } = useAuth();
  return hasRole(...roles) ? children : fallback;
}

export default SoloRol;

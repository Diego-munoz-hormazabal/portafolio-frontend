import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

/**
 * Protege rutas según sesión y rol.
 *  - Sin sesión            → redirige a /login (y recuerda a dónde quería ir).
 *  - Con sesión, rol no permitido → redirige a /no-autorizado.
 *  - Rol permitido         → muestra la página.
 * Ej: <ProtectedRoute roles={['ADMIN']}><DashboardAdmin /></ProtectedRoute>
 *
 * Importante: esto mejora la experiencia, pero la protección real está en el backend
 * (aunque alguien manipule el frontend, la API responde 401/403).
 */
function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, rol } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (roles && !roles.includes(rol)) {
    return <Navigate to="/no-autorizado" replace />;
  }
  return children;
}

export default ProtectedRoute;

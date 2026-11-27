import { Link } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

function NoAutorizado() {
  const { rol } = useAuth();
  return (
    <div className="container py-5 text-center">
      <i className="bi bi-shield-lock text-danger" style={{ fontSize: '4rem' }} />
      <h2 className="mt-3">403 · Acceso denegado</h2>
      <p className="text-muted">
        Tu rol actual{rol ? <> (<strong>{rol}</strong>)</> : ''} no tiene permiso para ver esta página.
      </p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </div>
  );
}

export default NoAutorizado;

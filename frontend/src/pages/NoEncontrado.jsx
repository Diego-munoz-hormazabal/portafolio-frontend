import { Link } from 'react-router-dom';

function NoEncontrado() {
  return (
    <div className="container py-5 text-center">
      <h2>404 · Página no encontrada</h2>
      <Link to="/" className="btn btn-primary mt-3">Volver al inicio</Link>
    </div>
  );
}

export default NoEncontrado;

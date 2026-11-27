import { Alert, Spinner } from 'react-bootstrap';

/** Muestra "cargando" o un error de la API de forma uniforme. */
function Estado({ cargando, error, children }) {
  if (cargando) {
    return (
      <div className="text-center my-4" role="status">
        <Spinner animation="border" size="sm" className="me-2" />
        Cargando...
      </div>
    );
  }
  if (error) return <Alert variant="danger">{error}</Alert>;
  return children;
}

export default Estado;

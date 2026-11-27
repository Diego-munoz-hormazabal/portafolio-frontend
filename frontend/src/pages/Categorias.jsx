import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { noticiasService } from '../services';
import Estado from '../components/Estado';

/** Filtra noticias por categoría: GET /api/noticias/categorias y GET /api/noticias?categoria=X */
function Categorias({ titulo = 'Categorías de artículos' }) {
  const [categorias, setCategorias] = useState([]);
  const [categoriaSel, setCategoriaSel] = useState('');
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    noticiasService.categorias().then(setCategorias).catch(() => setCategorias([]));
  }, []);

  useEffect(() => {
    let activo = true;
    noticiasService
      .listar(categoriaSel)
      .then((data) => {
        if (!activo) return;
        setNoticias(data);
        setError('');
      })
      .catch((e) => activo && setError(e.message))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [categoriaSel]);

  const seleccionar = (cat) => {
    setCargando(true);
    setCategoriaSel(cat);
  };

  return (
    <div className="container py-4">
      <h2>{titulo}</h2>
      <p className="text-muted">Filtra las publicaciones según tu área de interés.</p>

      <div className="d-flex flex-wrap gap-2 my-3">
        {['', ...categorias].map((cat) => (
          <button
            key={cat || 'todas'}
            className={`btn ${categoriaSel === cat ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => seleccionar(cat)}
          >
            {cat || 'Todas'}
          </button>
        ))}
      </div>

      <Estado cargando={cargando} error={error}>
        <div className="row mt-3">
          {noticias.length === 0 ? (
            <p className="text-muted">No hay artículos en esta categoría.</p>
          ) : (
            noticias.map((n) => (
              <div key={n.id} className="col-md-4 mb-3">
                <div className="card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-secondary mb-2 align-self-start">{n.categoria}</span>
                    <h5 className="card-title">{n.titulo}</h5>
                    <p className="card-text flex-grow-1">
                      {n.contenido.length > 90 ? `${n.contenido.slice(0, 90)}...` : n.contenido}
                    </p>
                    <Link to={`/noticias/${n.id}`} className="btn btn-sm btn-outline-primary align-self-start">
                      Leer más
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Estado>
    </div>
  );
}

export default Categorias;

import { useEffect, useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { noticiasService } from '../../services';
import Estado from '../../components/Estado';

const CATEGORIAS = ['Tecnología', 'Deportes', 'Cultura', 'General'];

/**
 * Crear (POST /api/noticias) o editar (PUT /api/noticias/{id}) una noticia. Solo ADMIN.
 * La fecha y el autor NO se envían: los asigna el backend.
 */
function NoticiaForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({ titulo: '', contenido: '', categoria: 'Tecnología' });
  const [cargando, setCargando] = useState(editando);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!editando) return;
    noticiasService
      .obtener(id)
      .then((n) => setForm({ titulo: n.titulo, contenido: n.contenido, categoria: n.categoria || 'General' }))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id, editando]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError('');
    try {
      if (editando) await noticiasService.actualizar(id, form);
      else await noticiasService.crear(form);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <h2>{editando ? 'Editar noticia' : 'Crear nueva noticia'}</h2>
      <Estado cargando={cargando}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="noticia-titulo">
            <Form.Label>Título</Form.Label>
            <Form.Control name="titulo" value={form.titulo} onChange={handleChange} maxLength={150} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="noticia-categoria">
            <Form.Label>Categoría</Form.Label>
            <Form.Select name="categoria" value={form.categoria} onChange={handleChange}>
              {[...new Set([...CATEGORIAS, form.categoria])].map((c) => <option key={c} value={c}>{c}</option>)}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3" controlId="noticia-contenido">
            <Form.Label>Contenido</Form.Label>
            <Form.Control as="textarea" rows={6} name="contenido" value={form.contenido} onChange={handleChange} maxLength={4000} required />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit" variant="success" disabled={enviando}>
              {enviando ? 'Guardando...' : 'Guardar noticia'}
            </Button>
            <Link to="/admin" className="btn btn-secondary">Cancelar</Link>
          </div>
        </Form>
      </Estado>
    </div>
  );
}

export default NoticiaForm;

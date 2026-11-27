import { useEffect, useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { proyectosService } from '../../services';
import Estado from '../../components/Estado';

/** Crear (POST) o editar (PUT) un proyecto. Solo ADMIN. */
function ProyectoForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({ titulo: '', descripcion: '', tecnologias: '', imagen: '', link: '' });
  const [cargando, setCargando] = useState(editando);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!editando) return;
    proyectosService
      .obtener(id)
      .then((p) => setForm({
        titulo: p.titulo,
        descripcion: p.descripcion || '',
        tecnologias: p.tecnologias.join(', '),
        imagen: p.imagen || '',
        link: p.link || '',
      }))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, [id, editando]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError('');
    // "React, Spring Boot" -> ["React", "Spring Boot"]
    const datos = { ...form, tecnologias: form.tecnologias.split(',').map((t) => t.trim()).filter(Boolean) };
    try {
      if (editando) await proyectosService.actualizar(id, datos);
      else await proyectosService.crear(datos);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 800 }}>
      <h2>{editando ? 'Editar proyecto' : 'Nuevo proyecto'}</h2>
      <Estado cargando={cargando}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="proyecto-titulo">
            <Form.Label>Título</Form.Label>
            <Form.Control name="titulo" value={form.titulo} onChange={handleChange} maxLength={150} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="proyecto-descripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control as="textarea" rows={3} name="descripcion" value={form.descripcion} onChange={handleChange} maxLength={2000} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="proyecto-tecnologias">
            <Form.Label>Tecnologías (separadas por coma)</Form.Label>
            <Form.Control name="tecnologias" value={form.tecnologias} onChange={handleChange} placeholder="React, Spring Boot, MySQL" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="proyecto-imagen">
            <Form.Label>URL de imagen</Form.Label>
            <Form.Control type="url" name="imagen" value={form.imagen} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="proyecto-link">
            <Form.Label>URL del repositorio</Form.Label>
            <Form.Control type="url" name="link" value={form.link} onChange={handleChange} />
          </Form.Group>
          <div className="d-flex gap-2">
            <Button type="submit" variant="success" disabled={enviando}>
              {enviando ? 'Guardando...' : 'Guardar proyecto'}
            </Button>
            <Link to="/admin" className="btn btn-secondary">Cancelar</Link>
          </div>
        </Form>
      </Estado>
    </div>
  );
}

export default ProyectoForm;

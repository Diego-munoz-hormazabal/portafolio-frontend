import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { mensajesService } from '../services';
import { useAuth } from '../auth/useAuth';

const VACIO = { nombre: '', correo: '', mensaje: '' };

/**
 * Formulario de contacto: POST /api/mensajes
 * Es público, pero si hay sesión el token viaja en el header y el backend asocia
 * el mensaje al usuario (luego lo ve en "Mi cuenta").
 */
function Contacto({ titulo = 'Contacto', textoBoton = 'Enviar' }) {
  const { isAuthenticated, usuario } = useAuth();
  const [form, setForm] = useState(VACIO);
  const [estado, setEstado] = useState({ tipo: '', texto: '' });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setEstado({ tipo: '', texto: '' });
    try {
      await mensajesService.enviar(form);
      setEstado({ tipo: 'success', texto: '¡Mensaje enviado con éxito!' });
      setForm(VACIO);
    } catch (err) {
      setEstado({ tipo: 'danger', texto: err.message });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="container py-5" id="contacto">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="fw-bold text-center mb-4">{titulo}</h2>
          {isAuthenticated && (
            <Alert variant="info" className="py-2">
              Has iniciado sesión como <strong>{usuario}</strong>: el mensaje quedará guardado en tu cuenta.
            </Alert>
          )}
          {estado.texto && <Alert variant={estado.tipo}>{estado.texto}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="contacto-nombre">
              <Form.Label>Nombre</Form.Label>
              <Form.Control name="nombre" value={form.nombre} onChange={handleChange} placeholder="Tu nombre" required maxLength={100} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="contacto-correo">
              <Form.Label>Correo</Form.Label>
              <Form.Control type="email" name="correo" value={form.correo} onChange={handleChange} placeholder="tu@correo.cl" required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="contacto-mensaje">
              <Form.Label>Mensaje</Form.Label>
              <Form.Control as="textarea" rows={4} name="mensaje" value={form.mensaje} onChange={handleChange} placeholder="Tu mensaje" required maxLength={4000} />
            </Form.Group>
            <Button type="submit" disabled={enviando}>
              {enviando ? 'Enviando...' : textoBoton}
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default Contacto;

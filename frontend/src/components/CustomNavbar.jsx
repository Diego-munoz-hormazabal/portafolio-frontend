import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

/**
 * Menú que cambia según el rol:
 *  - Visitante: Inicio, Categorías, Iniciar sesión, Registrarse
 *  - USER     : + Mi cuenta
 *  - ADMIN    : + Mi cuenta + Panel Admin
 */
function CustomNavbar({ nombreSitio = 'Mi Portafolio' }) {
  const { isAuthenticated, isAdmin, usuario, rol, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">{nombreSitio}</Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" />
        <Navbar.Collapse id="menu-principal">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/categorias">Categorías</Nav.Link>
            {isAuthenticated && <Nav.Link as={NavLink} to="/mi-cuenta">Mi cuenta</Nav.Link>}
            {isAdmin && (
              <Nav.Link as={NavLink} to="/admin" className="text-warning">
                <i className="bi bi-speedometer2 me-1" />Panel Admin
              </Nav.Link>
            )}
          </Nav>
          <Nav className="align-items-lg-center gap-2">
            {isAuthenticated ? (
              <>
                <Navbar.Text className="text-light">
                  <i className="bi bi-person-circle me-1" />
                  {usuario}{' '}
                  <Badge bg={isAdmin ? 'warning' : 'info'} text="dark" data-testid="badge-rol">{rol}</Badge>
                </Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/registro" variant="outline-light" size="sm">Registrarse</Button>
                <Button as={Link} to="/login" variant="primary" size="sm">Iniciar sesión</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;

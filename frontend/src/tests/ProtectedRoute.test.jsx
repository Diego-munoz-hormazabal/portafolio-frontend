import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthProvider';
import ProtectedRoute from '../components/ProtectedRoute';
import { guardarSesionFalsa } from './helpers';

function renderEn(ruta) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[ruta]}>
        <Routes>
          <Route path="/login" element={<p>Página login</p>} />
          <Route path="/no-autorizado" element={<p>Página 403</p>} />
          <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><p>Panel admin</p></ProtectedRoute>} />
          <Route path="/mi-cuenta" element={<ProtectedRoute roles={['USER', 'ADMIN']}><p>Mi cuenta</p></ProtectedRoute>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe('ProtectedRoute (restricciones por rol)', () => {
  it('sin sesión redirige a /login', () => {
    renderEn('/admin');
    expect(screen.getByText('Página login')).toBeInTheDocument();
  });

  it('un USER no puede entrar al panel admin', () => {
    guardarSesionFalsa('USER');
    renderEn('/admin');
    expect(screen.getByText('Página 403')).toBeInTheDocument();
  });

  it('un USER sí puede entrar a Mi cuenta', () => {
    guardarSesionFalsa('USER');
    renderEn('/mi-cuenta');
    expect(screen.getByText('Mi cuenta')).toBeInTheDocument();
  });

  it('un ADMIN entra al panel admin', () => {
    guardarSesionFalsa('ADMIN');
    renderEn('/admin');
    expect(screen.getByText('Panel admin')).toBeInTheDocument();
  });
});

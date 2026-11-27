import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../auth/AuthProvider';
import CustomNavbar from '../components/CustomNavbar';
import { guardarSesionFalsa } from './helpers';

const renderNavbar = () =>
  render(
    <AuthProvider>
      <MemoryRouter>
        <CustomNavbar nombreSitio="Portafolio" />
      </MemoryRouter>
    </AuthProvider>,
  );

describe('CustomNavbar (menú según rol)', () => {
  it('visitante ve Iniciar sesión y no ve Panel Admin', () => {
    renderNavbar();
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    expect(screen.queryByText('Panel Admin')).not.toBeInTheDocument();
  });

  it('USER ve Mi cuenta pero no Panel Admin', () => {
    guardarSesionFalsa('USER');
    renderNavbar();
    expect(screen.getByText('Mi cuenta')).toBeInTheDocument();
    expect(screen.queryByText('Panel Admin')).not.toBeInTheDocument();
    expect(screen.getByTestId('badge-rol')).toHaveTextContent('USER');
  });

  it('ADMIN ve Panel Admin', () => {
    guardarSesionFalsa('ADMIN');
    renderNavbar();
    expect(screen.getByText('Panel Admin')).toBeInTheDocument();
    expect(screen.getByTestId('badge-rol')).toHaveTextContent('ADMIN');
  });
});

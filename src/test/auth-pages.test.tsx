import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { ROUTES } from '@/constants/routes';
import { ForgotPasswordPage } from '@/pages/auth/forgot-password/ForgotPasswordPage';
import { LoginPage } from '@/pages/auth/login/LoginPage';
import { HomePage } from '@/pages/home/HomePage';
import { NotFoundPage } from '@/pages/home/NotFoundPage';
import { RoutePlaceholderPage } from '@/pages/home/RoutePlaceholderPage';

function renderAuthApp(initialEntries: string[] = [ROUTES.login]) {
  const router = createMemoryRouter(
    [
      {
        element: <HomePage />,
        path: ROUTES.home,
      },
      {
        element: <LoginPage />,
        path: ROUTES.login,
      },
      {
        element: <RoutePlaceholderPage kind="register" />,
        path: ROUTES.register,
      },
      {
        element: <ForgotPasswordPage />,
        path: ROUTES.forgotPassword,
      },
      {
        element: <NotFoundPage />,
        path: '*',
      },
    ],
    { initialEntries },
  );

  return render(
    <RouterProvider
      future={{ v7_startTransition: true }}
      router={router}
    />,
  );
}

describe('LoginPage', () => {
  it('renderiza los campos principales del login', () => {
    renderAuthApp();

    expect(screen.getByRole('heading', { level: 1, name: /bienvenido/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^contraseña$/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /olvidó su contraseña/i })).toBeInTheDocument();
  });

  it('muestra errores inline y enfoca el primer campo inválido al enviar vacío', async () => {
    const user = userEvent.setup();

    renderAuthApp();
    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }));

    const emailInput = screen.getByLabelText(/correo electrónico/i);

    expect(screen.getByText(/el correo es obligatorio/i)).toBeInTheDocument();
    expect(screen.getByText(/la contraseña es obligatoria/i)).toBeInTheDocument();
    expect(emailInput).toHaveFocus();
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
  });

  it('valida el formato del correo en front', async () => {
    const user = userEvent.setup();

    renderAuthApp();
    await user.type(screen.getByLabelText(/correo electrónico/i), 'correo-invalido');
    await user.type(screen.getByLabelText(/^contraseña$/i), 'clave-segura');
    await user.click(screen.getByRole('button', { name: /iniciar sesión/i }));

    expect(screen.getByText(/ingresa un correo válido/i)).toBeInTheDocument();
  });

  it('permite mostrar y ocultar la contraseña', async () => {
    const user = userEvent.setup();

    renderAuthApp();

    const passwordInput = screen.getByLabelText(/^contraseña$/i);

    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: /mostrar contraseña/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: /ocultar contraseña/i }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('prepara los enlaces a recuperación de contraseña y registro', () => {
    renderAuthApp();

    expect(screen.getByRole('link', { name: /olvidó su contraseña/i })).toHaveAttribute(
      'href',
      ROUTES.forgotPassword,
    );
    expect(screen.getByRole('link', { name: /^crear cuenta$/i })).toHaveAttribute(
      'href',
      ROUTES.register,
    );
  });

  it('renderiza la ruta futura de recuperación de contraseña', () => {
    renderAuthApp([ROUTES.forgotPassword]);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /recuperación de contraseña en preparación/i,
      }),
    ).toBeInTheDocument();
  });

  it('renderiza la ruta futura de registro', () => {
    renderAuthApp([ROUTES.register]);

    expect(
      screen.getByRole('heading', { level: 1, name: /registro en preparación/i }),
    ).toBeInTheDocument();
  });
});

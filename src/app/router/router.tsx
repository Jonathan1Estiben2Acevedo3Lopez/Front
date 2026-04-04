import { createBrowserRouter } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { HomePage } from '@/pages/home/HomePage';

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    Component: HomePage,
  },
  {
    path: ROUTES.login,
    lazy: async () => {
      const { LoginPage } = await import('@/pages/auth/login/LoginPage');
      return { Component: LoginPage };
    },
  },
  {
    path: ROUTES.register,
    lazy: async () => {
      const { RegisterPage } = await import('@/pages/auth/register/RegisterPage');
      return { Component: RegisterPage };
    },
  },
  {
    path: ROUTES.verifyEmail,
    lazy: async () => {
      const { VerifyEmailPage } = await import('@/pages/auth/verify-email/VerifyEmailPage');
      return { Component: VerifyEmailPage };
    },
  },
  {
    path: ROUTES.adminRoot,
    lazy: async () => {
      const { AdminLayout } = await import('@/pages/admin/AdminLayout');
      return { Component: AdminLayout };
    },
    children: [
      {
        index: true,
        Component: function AdminIndexRedirect() {
          return <Navigate replace to={ROUTES.adminUniversities} />;
        },
      },
      {
        path: 'universidades',
        lazy: async () => {
          const { AdminUniversitiesPage } = await import('@/pages/admin/universities/AdminUniversitiesPage');
          return { Component: AdminUniversitiesPage };
        },
      },
      {
        path: 'universidades/registrar',
        lazy: async () => {
          const { AdminRegisterUniversityPage } = await import('@/pages/admin/register-university/AdminRegisterUniversityPage');
          return { Component: AdminRegisterUniversityPage };
        },
      },
      {
        path: 'credenciales',
        lazy: async () => {
          const { AdminCredentialsPage } = await import('@/pages/admin/credentials/AdminCredentialsPage');
          return { Component: AdminCredentialsPage };
        },
      },
    ],
  },
  {
    path: ROUTES.forgotPassword,
    lazy: async () => {
      const { ForgotPasswordPage } = await import('@/pages/auth/forgot-password/ForgotPasswordPage');
      return { Component: ForgotPasswordPage };
    },
  },
  {
    path: '*',
    lazy: async () => {
      const { NotFoundPage } = await import('@/pages/home/NotFoundPage');
      return { Component: NotFoundPage };
    },
  },
]);

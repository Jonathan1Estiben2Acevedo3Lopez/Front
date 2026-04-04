import { createBrowserRouter } from 'react-router-dom';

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
      const { VerifyEmailPlaceholderPage } = await import(
        '@/pages/auth/verify-email/VerifyEmailPlaceholderPage'
      );
      return { Component: VerifyEmailPlaceholderPage };
    },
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

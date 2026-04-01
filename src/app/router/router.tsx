import { createBrowserRouter } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { ForgotPasswordPage } from '@/pages/auth/forgot-password/ForgotPasswordPage';
import { LoginPage } from '@/pages/auth/login/LoginPage';
import { HomePage } from '@/pages/home/HomePage';
import { NotFoundPage } from '@/pages/home/NotFoundPage';
import { RoutePlaceholderPage } from '@/pages/home/RoutePlaceholderPage';

export const router = createBrowserRouter([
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
]);

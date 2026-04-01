import { createBrowserRouter } from 'react-router-dom';

import { ROUTES } from '@/constants/routes';
import { HomePage } from '@/pages/home/HomePage';
import { NotFoundPage } from '@/pages/home/NotFoundPage';
import { RoutePlaceholderPage } from '@/pages/home/RoutePlaceholderPage';

export const router = createBrowserRouter([
  {
    element: <HomePage />,
    path: ROUTES.home,
  },
  {
    element: <RoutePlaceholderPage kind="login" />,
    path: ROUTES.login,
  },
  {
    element: <RoutePlaceholderPage kind="register" />,
    path: ROUTES.register,
  },
  {
    element: <NotFoundPage />,
    path: '*',
  },
]);

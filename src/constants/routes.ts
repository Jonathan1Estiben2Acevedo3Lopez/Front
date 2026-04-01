export const ROUTES = {
  forgotPassword: '/recuperar-contrasena',
  home: '/',
  login: '/login',
  register: '/registro',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

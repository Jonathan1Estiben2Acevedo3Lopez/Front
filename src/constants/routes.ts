export const ROUTES = {
  forgotPassword: '/recuperar-contrasena',
  home: '/',
  login: '/login',
  register: '/registro',
  verifyEmail: '/verificar-correo',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

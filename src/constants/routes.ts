export const ROUTES = {
  adminCredentials: '/admin/credenciales',
  adminRegisterUniversity: '/admin/universidades/registrar',
  adminRoot: '/admin',
  adminUniversities: '/admin/universidades',
  forgotPassword: '/recuperar-contrasena',
  home: '/',
  login: '/login',
  register: '/registro',
  verifyEmail: '/verificar-correo',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

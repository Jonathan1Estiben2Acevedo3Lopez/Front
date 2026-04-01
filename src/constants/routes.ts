export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/registro',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

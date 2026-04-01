import { ROUTES } from '@/constants/routes';

import type { AuthContent } from './types';

export const authContent: AuthContent = {
  forgotPassword: {
    description:
      'La recuperación de contraseña quedará conectada en la siguiente fase de autenticación, sin rehacer esta experiencia visual.',
    eyebrow: 'Ruta preparada para crecer',
    meta: {
      description:
        'Docqee prepara la recuperación de contraseña para futuras fases de autenticación.',
      title: 'Docqee | Recuperar contraseña',
    },
    primaryCta: {
      kind: 'internal',
      label: 'Volver a iniciar sesión',
      to: ROUTES.login,
    },
    secondaryCta: {
      kind: 'internal',
      label: 'Volver al inicio',
      to: ROUTES.home,
    },
    title: 'Recuperación de contraseña en preparación',
  },
  login: {
    email: {
      invalidMessage: 'Ingresa un correo válido',
      label: 'Correo electrónico',
      placeholder: 'nombre@gmail.com',
      requiredMessage: 'El correo es obligatorio',
    },
    forgotPasswordCta: {
      kind: 'internal',
      label: '¿Olvidó su contraseña?',
      to: ROUTES.forgotPassword,
    },
    generalErrorMessage: 'Usuario o contraseña incorrectos',
    meta: {
      description:
        'Accede a tu cuenta de Docqee para continuar con tu experiencia odontológica universitaria.',
      title: 'Docqee | Iniciar sesión',
    },
    password: {
      hidePasswordLabel: 'Ocultar contraseña',
      label: 'Contraseña',
      placeholder: '••••••••',
      requiredMessage: 'La contraseña es obligatoria',
      showPasswordLabel: 'Mostrar contraseña',
    },
    registerCta: {
      kind: 'internal',
      label: 'Crear cuenta',
      to: ROUTES.register,
    },
    registerPrompt: '¿Aún no tienes cuenta?',
    submitLabel: 'Iniciar sesión',
    subtitle: 'Accede a tu cuenta',
    title: 'Bienvenido',
  },
};

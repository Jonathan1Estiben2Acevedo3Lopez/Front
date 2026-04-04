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
  register: {
    accountSection: {
      description:
        'Define un acceso seguro para continuar con tu vinculaci\u00F3n como paciente dentro de Docqee.',
      title: 'Contacto y acceso',
    },
    locationSection: {
      description:
        'Estos cat\u00E1logos quedar\u00E1n conectados a base de datos en la integraci\u00F3n de backend sin rehacer esta interfaz.',
      title: 'Ubicaci\u00F3n',
    },
    loginCta: {
      kind: 'internal',
      label: 'Iniciar sesi\u00F3n',
      to: ROUTES.login,
    },
    loginPrompt: '\u00BFYa tienes cuenta?',
    meta: {
      description:
        'Crea tu cuenta de paciente en Docqee para iniciar tu vinculaci\u00F3n con estudiantes de odontolog\u00EDa.',
      title: 'Docqee | Crear cuenta',
    },
    password: {
      confirmLabel: 'Confirmar contrase\u00F1a',
      confirmMismatchMessage: 'La confirmaci\u00F3n no coincide con la contrase\u00F1a',
      confirmPlaceholder: 'Repite tu contrase\u00F1a',
      confirmRequiredMessage: 'Debes confirmar la contrase\u00F1a',
      hidePasswordLabel: 'Ocultar contrase\u00F1a',
      label: 'Contrase\u00F1a',
      placeholder: 'Crea una contrase\u00F1a segura',
      requiredMessage: 'La contrase\u00F1a es obligatoria',
      requirements: [
        { key: 'minLength', label: 'M\u00EDnimo 8 caracteres.' },
        { key: 'uppercase', label: 'M\u00EDnimo una letra may\u00FAscula.' },
        { key: 'lowercase', label: 'M\u00EDnimo una letra min\u00FAscula.' },
        { key: 'number', label: 'M\u00EDnimo un n\u00FAmero.' },
        { key: 'special', label: 'M\u00EDnimo un car\u00E1cter especial.' },
      ],
      requirementsMessage: 'La contrase\u00F1a debe cumplir todos los requisitos',
      showPasswordLabel: 'Mostrar contrase\u00F1a',
    },
    patientFields: {
      birthDate: {
        futureDateMessage: 'La fecha de nacimiento no puede ser futura',
        label: 'Fecha de nacimiento',
        placeholder: '',
        requiredMessage: 'La fecha de nacimiento es obligatoria',
      },
      city: {
        emptyMessage: 'No encontramos ciudades disponibles',
        errorMessage: 'No pudimos cargar las ciudades',
        label: 'Ciudad',
        loadingMessage: 'Cargando ciudades...',
        placeholder: 'Selecciona una ciudad',
        requiredMessage: 'La ciudad es obligatoria',
      },
      documentNumber: {
        label: 'N\u00FAmero de documento',
        placeholder: 'Ingresa tu n\u00FAmero de documento',
        requiredMessage: 'El n\u00FAmero de documento es obligatorio',
      },
      documentType: {
        emptyMessage: 'No encontramos tipos de documento disponibles',
        errorMessage: 'No pudimos cargar los tipos de documento',
        label: 'Tipo de documento',
        loadingMessage: 'Cargando tipos de documento...',
        placeholder: 'Selecciona un tipo de documento',
        requiredMessage: 'El tipo de documento es obligatorio',
      },
      email: {
        invalidMessage: 'Ingresa un correo electr\u00F3nico v\u00E1lido',
        label: 'Correo electr\u00F3nico',
        placeholder: 'nombre@correo.com',
        requiredMessage: 'El correo electr\u00F3nico es obligatorio',
      },
      firstName: {
        label: 'Nombres',
        placeholder: 'Ingresa tus nombres',
        requiredMessage: 'Los nombres son obligatorios',
      },
      lastName: {
        label: 'Apellidos',
        placeholder: 'Ingresa tus apellidos',
        requiredMessage: 'Los apellidos son obligatorios',
      },
      locality: {
        emptyMessage: 'No encontramos localidades disponibles',
        errorMessage: 'No pudimos cargar las localidades',
        label: 'Localidad',
        loadingMessage: 'Cargando localidades...',
        placeholder: 'Selecciona una localidad',
        placeholderWithoutCity: 'Selecciona una ciudad primero',
        requiredMessage: 'La localidad es obligatoria',
      },
      phone: {
        label: 'Celular',
        placeholder: 'Ingresa tu n\u00FAmero de celular',
        requiredMessage: 'El celular es obligatorio',
      },
      sex: {
        label: 'Sexo',
        options: ['FEMENINO', 'MASCULINO', 'OTRO'],
        requiredMessage: 'Debes seleccionar una opci\u00F3n de sexo',
      },
    },
    personalSection: {
      description:
        'Completa la informaci\u00F3n del paciente para iniciar el proceso de vinculaci\u00F3n.',
      title: 'Informaci\u00F3n personal',
    },
    privacyConsent: {
      label:
        'Autorizo el tratamiento de mis datos personales para la gesti\u00F3n del servicio odontol\u00F3gico universitario.',
      requiredMessage: 'Debes autorizar el tratamiento de datos personales',
    },
    submitLabel: 'Crear cuenta',
    subtitle:
      'Registra tus datos para comenzar tu vinculaci\u00F3n con estudiantes de odontolog\u00EDa.',
    termsConsent: {
      label: 'Acepto los t\u00E9rminos y condiciones de uso de Docqee.',
      requiredMessage: 'Debes aceptar los t\u00E9rminos y condiciones',
    },
    title: 'Crear cuenta',
    tutorFields: {
      documentNumber: {
        label: 'N\u00FAmero de documento del tutor',
        placeholder: 'Ingresa el documento del tutor',
        requiredMessage: 'El documento del tutor es obligatorio',
      },
      documentType: {
        emptyMessage: 'No encontramos tipos de documento disponibles',
        errorMessage: 'No pudimos cargar los tipos de documento',
        label: 'Tipo de documento del tutor',
        loadingMessage: 'Cargando tipos de documento...',
        placeholder: 'Selecciona un tipo de documento',
        requiredMessage: 'El tipo de documento del tutor es obligatorio',
      },
      email: {
        invalidMessage: 'Ingresa un correo electr\u00F3nico v\u00E1lido para el tutor',
        label: 'Correo electr\u00F3nico del tutor',
        placeholder: 'tutor@correo.com',
        requiredMessage: 'El correo electr\u00F3nico del tutor es obligatorio',
      },
      firstName: {
        label: 'Nombres del tutor',
        placeholder: 'Ingresa los nombres del tutor',
        requiredMessage: 'Los nombres del tutor son obligatorios',
      },
      lastName: {
        label: 'Apellidos del tutor',
        placeholder: 'Ingresa los apellidos del tutor',
        requiredMessage: 'Los apellidos del tutor son obligatorios',
      },
      phone: {
        label: 'Celular del tutor',
        placeholder: 'Ingresa el celular del tutor',
        requiredMessage: 'El celular del tutor es obligatorio',
      },
    },
    tutorSection: {
      description:
        'Esta secci\u00F3n aparece cuando la fecha de nacimiento indica que el paciente es menor de edad.',
      title: 'Tutor legal / responsable',
    },
  },
  verifyEmail: {
    description:
      'La pantalla para ingresar el c\u00F3digo de verificaci\u00F3n quedar\u00E1 conectada en la siguiente fase sin rehacer este flujo.',
    eyebrow: 'Verificaci\u00F3n preparada para crecer',
    emailFallback: 'tu correo registrado',
    emailPrefix: 'Dejamos listo el siguiente paso para enviar un c\u00F3digo a',
    meta: {
      description:
        'Docqee prepara la verificaci\u00F3n por correo para la siguiente fase del registro.',
      title: 'Docqee | Verificaci\u00F3n por correo',
    },
    primaryCta: {
      kind: 'internal',
      label: 'Volver al inicio',
      to: ROUTES.home,
    },
    secondaryCta: {
      kind: 'internal',
      label: 'Iniciar sesi\u00F3n',
      to: ROUTES.login,
    },
    title: 'Verificaci\u00F3n por correo en preparaci\u00F3n',
  },
};

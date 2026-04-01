const CONFIG = {
  // Marca
  company: 'Dysior',
  tagline: 'Gestiona tu equipo con claridad y velocidad',
  description: 'La plataforma que organiza tu equipo, da trazabilidad a cada solicitud y mantiene a todos en la misma página.',
  appUrl: 'https://app.dysior.com',

  // Contacto
  email: 'hola@dysior.com',

  // Hero
  hero: {
    title: 'El caos en tu equipo tiene solución',
    subtitle: 'Centraliza todas las solicitudes, asígnalas al nivel correcto y da seguimiento en tiempo real. Sin WhatsApp, sin Excel, sin pérdidas.',
    cta: 'Empieza gratis',
    ctaSecondary: 'Ver demo'
  },

  // Problemas
  problems: [
    {
      icon: '😤',
      title: 'Las solicitudes se pierden',
      description: 'WhatsApp, correos y llamadas hacen imposible dar seguimiento a cada pedido.'
    },
    {
      icon: '🤷',
      title: 'Nadie sabe quién atiende qué',
      description: 'Sin asignación clara, las tareas quedan sin dueño y los clientes esperan sin respuesta.'
    },
    {
      icon: '📊',
      title: 'Cero visibilidad para la gerencia',
      description: 'Los líderes no saben el estado real del equipo sin preguntar uno por uno.'
    }
  ],

  // Funciones
  features: [
    {
      icon: '🔍',
      title: 'Trazabilidad completa',
      description: 'Cada ticket tiene un historial detallado: quién lo creó, quién lo atendió, cuándo se resolvió.'
    },
    {
      icon: '🏗️',
      title: 'Jerarquía inteligente',
      description: 'Define los niveles de tu equipo y el sistema enruta cada solicitud al responsable correcto automáticamente.'
    },
    {
      icon: '🔔',
      title: 'Notificaciones en tiempo real',
      description: 'Tu equipo recibe alertas por email en cada cambio importante. Nadie se pierde nada.'
    }
  ],

  // Pasos
  steps: [
    { number: '01', title: 'Registra tu empresa', description: 'Crea tu cuenta en menos de 2 minutos.' },
    { number: '02', title: 'Configura tu equipo', description: 'Define roles, niveles y categorías según tu estructura.' },
    { number: '03', title: 'Empieza a gestionar', description: 'Tu equipo crea tickets y tú tienes visibilidad total.' }
  ],

  // Precios
  plans: [
    {
      name: 'Starter',
      price: 29,
      users: '10',
      features: ['Hasta 10 usuarios', 'Tickets ilimitados', 'Notificaciones por email', 'Soporte por email'],
      highlighted: false,
      cta: 'Empezar'
    },
    {
      name: 'Growth',
      price: 59,
      users: '30',
      features: ['Hasta 30 usuarios', 'Tickets ilimitados', 'Roles y permisos avanzados', 'Dashboard y reportes', 'Soporte prioritario'],
      highlighted: true,
      cta: 'Empezar'
    },
    {
      name: 'Business',
      price: 99,
      users: 'ilimitados',
      features: ['Usuarios ilimitados', 'Todo de Growth', 'Integraciones API', 'Soporte dedicado', 'Onboarding incluido'],
      highlighted: false,
      cta: 'Contactar'
    }
  ],

  // CTA final
  closing: {
    title: '¿Listo para ordenar tu equipo?',
    subtitle: 'Empieza gratis hoy. Sin tarjeta de crédito.',
    cta: 'Crear cuenta gratis'
  }
}

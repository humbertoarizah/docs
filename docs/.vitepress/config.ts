import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "es-MX",
  title: "Stellar PLD",
  description:
    "Documentación de la Plataforma de Prevención de Lavado de Dinero",
  appearance: "dark",
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ["link", { rel: "preconnect", href: "https://fonts.googleapis.com" }],
    [
      "link",
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
    ],
    [
      "link",
      {
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
        rel: "stylesheet",
      },
    ],
  ],

  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "Stellar PLD",

    nav: [
      { text: "Guía", link: "/introduccion/" },
      { text: "Alertas", link: "/alertas/" },
      { text: "Reportes", link: "/reportes/" },
      { text: "Préstamos", link: "/prestamos/" },
      { text: "Admin", link: "/administracion/" },
    ],

    sidebar: {
      "/introduccion/": [
        {
          text: "Introducción",
          items: [
            { text: "¿Qué es Stellar PLD?", link: "/introduccion/" },
            { text: "Primeros Pasos", link: "/introduccion/primeros-pasos" },
            { text: "Conceptos Clave", link: "/introduccion/conceptos-clave" },
            { text: "Navegación", link: "/introduccion/navegacion" },
          ],
        },
      ],
      "/roles/": [
        {
          text: "Roles y Permisos",
          items: [
            { text: "Jerarquía de Roles", link: "/roles/" },
            { text: "Administrador", link: "/roles/administrador" },
            { text: "CTO", link: "/roles/cto" },
            {
              text: "Oficial de Cumplimiento",
              link: "/roles/oficial-cumplimiento",
            },
            { text: "Oficial de Crédito", link: "/roles/oficial-credito" },
            { text: "Oficial de Cobranza", link: "/roles/oficial-cobranza" },
            { text: "Gerente de Sucursal", link: "/roles/gerente-sucursal" },
            { text: "Analista", link: "/roles/analista" },
            { text: "Auditor", link: "/roles/auditor" },
            { text: "Empleado", link: "/roles/empleado" },
          ],
        },
      ],
      "/alertas/": [
        {
          text: "Detección de Alertas",
          items: [
            { text: "Visión General", link: "/alertas/" },
            {
              text: "Alertas de Transacciones",
              link: "/alertas/alertas-transacciones",
            },
            { text: "Alertas de Clientes", link: "/alertas/alertas-clientes" },
            { text: "Alertas de Riesgo", link: "/alertas/alertas-riesgo" },
            { text: "Investigación", link: "/alertas/investigacion" },
            { text: "Dictaminación", link: "/alertas/dictaminacion" },
            { text: "Configuración", link: "/alertas/configuracion" },
          ],
        },
      ],
      "/reportes/": [
        {
          text: "Reportes Regulatorios",
          items: [
            { text: "Visión General", link: "/reportes/" },
            {
              text: "Operaciones Relevantes",
              link: "/reportes/operaciones-relevantes",
            },
            {
              text: "Operaciones Inusuales",
              link: "/reportes/operaciones-inusuales",
            },
            {
              text: "Preocupaciones Internas",
              link: "/reportes/preocupaciones-internas",
            },
            {
              text: "Estructura de Columnas",
              link: "/reportes/estructura-columnas",
            },
            { text: "Generación y Envío", link: "/reportes/generacion-envio" },
          ],
        },
      ],
      "/escalamiento/": [
        {
          text: "Escalamiento por Email",
          items: [
            { text: "Visión General", link: "/escalamiento/" },
            { text: "Flujos de Escalamiento", link: "/escalamiento/flujos" },
            { text: "Preferencias", link: "/escalamiento/preferencias" },
            { text: "Digest Semanal", link: "/escalamiento/digest-semanal" },
          ],
        },
      ],
      "/prestamos/": [
        {
          text: "Ciclo de Vida de Préstamos",
          items: [
            { text: "Visión General", link: "/prestamos/" },
            { text: "Productos SOFOM", link: "/prestamos/productos" },
            { text: "Originación", link: "/prestamos/originacion" },
            { text: "Amortización", link: "/prestamos/amortizacion" },
            { text: "Transacciones", link: "/prestamos/transacciones" },
            {
              text: "Asignación de Pagos",
              link: "/prestamos/asignacion-pagos",
            },
          ],
        },
      ],
      "/exportacion/": [
        {
          text: "Exportación de Portafolio",
          items: [
            { text: "Visión General", link: "/exportacion/" },
            {
              text: "Contenido del Excel",
              link: "/exportacion/contenido-excel",
            },
            {
              text: "Generar Exportación",
              link: "/exportacion/generar-exportacion",
            },
          ],
        },
      ],
      "/administracion/": [
        {
          text: "Administración",
          items: [
            { text: "Visión General", link: "/administracion/" },
            { text: "Impersonación", link: "/administracion/impersonacion" },
            { text: "Anuncios", link: "/administracion/anuncios" },
            { text: "Seguridad", link: "/administracion/seguridad" },
          ],
        },
      ],
    },

    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "Buscar",
            buttonAriaLabel: "Buscar",
          },
          modal: {
            displayDetails: "Mostrar detalles",
            resetButtonTitle: "Limpiar búsqueda",
            backButtonTitle: "Cerrar búsqueda",
            noResultsText: "Sin resultados para",
            footer: {
              selectText: "seleccionar",
              selectKeyAriaLabel: "enter",
              navigateText: "navegar",
              navigateUpKeyAriaLabel: "flecha arriba",
              navigateDownKeyAriaLabel: "flecha abajo",
              closeText: "cerrar",
              closeKeyAriaLabel: "escape",
            },
          },
        },
      },
    },

    docFooter: {
      prev: "Anterior",
      next: "Siguiente",
    },

    outline: {
      label: "En esta página",
    },

    lastUpdated: {
      text: "Última actualización",
    },

    returnToTopLabel: "Volver arriba",
    sidebarMenuLabel: "Menú",
    darkModeSwitchLabel: "Tema",
    lightModeSwitchTitle: "Cambiar a modo claro",
    darkModeSwitchTitle: "Cambiar a modo oscuro",

    socialLinks: [{ icon: "github", link: "https://github.com/stellar" }],

    footer: {
      message: "Documentación interna de Stellar PLD",
      copyright: "© 2024-2026 Stellar",
    },
  },
});

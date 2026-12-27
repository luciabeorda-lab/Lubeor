import type { SiteConfig } from '../types/site';

/**
 * -----------------------------------------------------------------------------
 * CONFIGURACIÓN CENTRALIZADA — LUBEOR
 * -----------------------------------------------------------------------------
 * Modificá textos, visibilidad de la imagen, botones y URLs desde este archivo
 * sin necesidad de editar componentes visuales.
 *
 * NOTA: Los enlaces que todavía no están publicados se mantienen en `null` para
 * evitar URLs inventadas. Al reemplazar `null` por una URL real ("https://..."),
 * el botón se comportará automáticamente como enlace externo.
 */

// Placeholders de URLs pendientes de definir
const TRAVEL_APPS_GUIDE_URL: string | null = null;
const GLOW_UP_ECOMMERCE_URL: string | null = null;
const DIGITAL_BUSINESS_URL: string | null = null;

// Perfiles sociales
const INSTAGRAM_PROFILE_URL: string = 'https://www.instagram.com/lubeor';
const TIKTOK_PROFILE_URL: string = 'https://www.tiktok.com/@lubeor';

export const siteConfig: SiteConfig = {
  brand: {
    name: 'Lucia A. Beorda',
    tagline: 'travel, wellness and digital business',
    description:
      'coleccionando lugares y experiencias, descubriendo pequeños hábitos para disfrutar más de cada etapa.',
    footerSignature: 'LUCIA A. BEORDA · TRAVEL · LIFESTYLE · BEAUTY · WELLNESS',
    hero: {
      // Cambiá a `false` si preferís mostrar la landing sin fotografía
      showImage: true,
      imageSrc: '/assets/aistudio/298CC663-79D6-4B7E-88D9-17778E933BA1_06329c88.JPG',
      imageAlt: 'Retrato personal de Lucia A. Beorda',
    },
  },

  links: [
    {
      id: 'travel-apps',
      enabled: true,
      title: '✈️ Mis apps favoritas para viajar',
      description: 'Las herramientas que utilizo para organizar mis viajes.',
      url: TRAVEL_APPS_GUIDE_URL,
      internalView: 'travel-essentials',
      openInNewTab: true,
      accent: 'sage',
      category: 'travel-apps',
      pendingMessage:
        'La guía de apps de viaje estará disponible muy pronto.',
    },
    {
      id: 'glow-up-essentials',
      enabled: true,
      title: '✨ Mis essentials para mi glow up era',
      description: 'Mis favoritos de beauty, skincare y wellness.',
      url: GLOW_UP_ECOMMERCE_URL,
      openInNewTab: true,
      accent: 'terracotta',
      category: 'beauty-wellness',
      pendingMessage:
        'El enlace a la selección de essentials se activará próximamente.',
    },
    {
      id: 'digital-business',
      enabled: true,
      title: '🤎 Desarrollá tu negocio digital conmigo',
      description:
        'Conocé una nueva forma de emprender y desarrollar tu propio negocio.',
      url: DIGITAL_BUSINESS_URL,
      openInNewTab: true,
      accent: 'umber',
      category: 'digital-business',
      pendingMessage:
        'La presentación del negocio digital estará disponible próximamente.',
    },
  ],

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@lubeor',
      url: INSTAGRAM_PROFILE_URL,
      enabled: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@lubeor',
      url: TIKTOK_PROFILE_URL,
      enabled: true,
    },
  ],
};

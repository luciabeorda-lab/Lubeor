export type LinkAccent = 'sage' | 'terracotta' | 'umber';

export type SocialPlatform = 'instagram' | 'tiktok';

export interface HeroMediaConfig {
  /** Cambiá a false para ocultar la imagen editorial y centrar el contenido */
  showImage: boolean;
  /** Ruta a la fotografía personal o editorial de marca */
  imageSrc: string;
  /** Texto alternativo descriptivo para accesibilidad */
  imageAlt: string;
}

export interface BrandConfig {
  name: string;
  tagline: string;
  description: string;
  footerSignature: string;
  hero: HeroMediaConfig;
}

export interface LinkItem {
  id: string;
  /** Cambiá a false para desactivar el botón sin alterar el diseño */
  enabled: boolean;
  title: string;
  description?: string;
  /**
   * URL externa de destino (ej: "https://...").
   * Dejá en null mientras el enlace no esté publicado.
   */
  url: string | null;
  /** Vista interna opcional (ej: "travel-essentials") */
  internalView?: 'travel-essentials';
  openInNewTab: boolean;
  accent: LinkAccent;
  /** Mensaje opcional si el usuario toca el enlace cuando url es null */
  pendingMessage?: string;
  /**
   * Categoría preparada para escalar a futuras secciones:
   * 'travel-apps' | 'beauty-wellness' | 'digital-business' |
   * 'travel-guides' | 'accommodations' | 'travel-insurance' |
   * 'experiences' | 'collaborations'
   */
  category:
    | 'travel-apps'
    | 'beauty-wellness'
    | 'digital-business'
    | 'travel-guides'
    | 'accommodations'
    | 'travel-insurance'
    | 'experiences'
    | 'collaborations';
}

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  /**
   * URL externa del perfil social (ej: "https://instagram.com/tu_usuario").
   * Dejá en null mientras no configures la URL real.
   */
  url: string | null;
  handle?: string;
  enabled: boolean;
}

export interface SiteConfig {
  brand: BrandConfig;
  links: LinkItem[];
  socials: SocialLink[];
}

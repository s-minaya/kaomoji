// ═══════════════════════════════════════════════════════════════
// ENLACES
// ═══════════════════════════════════════════════════════════════

// POR QUÉ: todas las URLs en un solo sitio. Si cambia el nombre del repo
// o el dominio, se toca este archivo y nada más.
export const REPOSITORY_URL = 'https://github.com/s-minaya/kaomoji';
export const ISSUES_URL = `${REPOSITORY_URL}/issues`;

export type SocialIconName = 'instagram' | 'tiktok' | 'youtube' | 'x' | 'code';

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIconName;
}

// TODO(nayami): añadir URL de LinkedIn (falta el enlace a su perfil y su icono).
export const socialLinkList: SocialLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/nayami.dev/', icon: 'instagram' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@nayami.dev', icon: 'tiktok' },
  { label: 'YouTube', url: 'https://www.youtube.com/@nayamidev', icon: 'youtube' },
  { label: 'X', url: 'https://x.com/nayamidev', icon: 'x' },
  { label: 'Código fuente', url: REPOSITORY_URL, icon: 'code' },
];

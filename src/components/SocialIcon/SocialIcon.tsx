import type { SocialIconName } from '../../data/links';
import './SocialIcon.scss';

interface SocialIconProps {
  name: SocialIconName;
}

// POR QUÉ: iconos SVG sencillos dibujados a mano en vez de una librería de
// iconos: son cinco y así no se añade ninguna dependencia.
function IconShape({ name }: SocialIconProps) {
  switch (name) {
    case 'instagram':
      return (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17 7h.01" />
        </>
      );
    case 'tiktok':
      return <path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 3 2.5 5.5 6 5.5" />;
    case 'youtube':
      return (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="M10 9.5v5l4.5-2.5z" />
        </>
      );
    case 'x':
      return <path d="M4 4l16 16M20 4L4 20" />;
    case 'code':
      return <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />;
  }
}

function SocialIcon({ name }: SocialIconProps) {
  // POR QUÉ: `aria-hidden` porque el enlace ya tiene su texto. Si no, el
  // lector de pantalla anunciaría un gráfico sin nombre.
  return (
    <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <IconShape name={name} />
    </svg>
  );
}

export default SocialIcon;

import './CatEars.scss';

// POR QUÉ: son los cascos de gato con neón azul de Yami, la mini-yo de
// nayami.dev, apoyados sobre el título. Son decorativos: `aria-hidden`
// para que el lector de pantalla no los anuncie.
// Cada `path` dibuja una pieza en "píxeles" sobre una rejilla de 48×9.
function CatEars() {
  return (
    <svg
      className="cat-ears"
      viewBox="0 0 48 9"
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
    >
      {/* ── Diadema y auriculares ─── */}
      <path className="cat-ears__neon" d="M2 6h44v1H2zM0 7h3v2H0zM45 7h3v2h-3z" />

      {/* ── Oreja izquierda ─── */}
      <path className="cat-ears__neon" d="M8 6V2h1V0h1v1h1v1h1v1h1v1h1v1h1v1z" />
      <path className="cat-ears__inner" d="M9 6V3h1v1h1v1h1v1z" />

      {/* ── Oreja derecha (la misma, en espejo) ─── */}
      <path className="cat-ears__neon" d="M40 6V2h-1V0h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1z" />
      <path className="cat-ears__inner" d="M39 6V3h-1v1h-1v1h-1v1z" />
    </svg>
  );
}

export default CatEars;

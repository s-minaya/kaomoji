import CatEars from '../CatEars/CatEars';
import './Header.scss';

function Header() {
  return (
    <header className="header">
      {/* ── Pantalla de inicio ─── */}
      <p className="header__press-start">
        Press start.
        <span className="header__cursor" aria-hidden="true" />
      </p>

      <div className="header__title-group">
        <CatEars />
        <h1 className="header__title">Kaomojis</h1>
      </div>

      <p className="header__subtitle">
        Todos los kaomojis que necesitas, por categorías. Haz clic y se copian.
      </p>

      {/* ── Anuncio del teclado ─── */}
      <section className="header__keyboard" aria-labelledby="keyboard-heading">
        <h2 id="keyboard-heading" className="header__keyboard-label">
          Próximo nivel
        </h2>
        <p className="header__keyboard-text">
          Estoy creando un teclado de kaomojis para el móvil: gratis, open source y sin
          recoger ni un dato. Primero para Android, después para iPhone.
        </p>
      </section>
    </header>
  );
}

export default Header;

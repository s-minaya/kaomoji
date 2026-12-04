import { ISSUES_URL, socialLinkList } from '../../data/links';
import SocialIcon from '../SocialIcon/SocialIcon';
import './Footer.scss';

function Footer() {
  return (
    <footer className="footer">
      {/* ── Proponer kaomojis ─── */}
      <p className="footer__propose">
        ¿Falta alguno? Propónmelo en los comentarios de LinkedIn o{' '}
        <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
          abre un issue en GitHub
          <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
        </a>
        .
      </p>

      <p className="footer__privacy">Esta web no usa cookies ni recoge datos.</p>

      {/* ── Firma y redes ─── */}
      <div className="footer__brand">
        <p className="footer__made-by">Hecho por nayami.dev</p>
        <nav aria-label="Redes de nayami.dev">
          <ul className="footer__social-list">
            {socialLinkList.map((socialLink) => (
              <li key={socialLink.url}>
                <a
                  className="footer__social-link"
                  href={socialLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name={socialLink.icon} />
                  {socialLink.label}
                  <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

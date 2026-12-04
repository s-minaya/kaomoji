import { ISSUES_URL } from '../../data/links';
import './EmptyState.scss';

function EmptyState() {
  return (
    <div className="empty-state">
      <p className="empty-state__kaomoji" aria-hidden="true">
        (・・ ) ?
      </p>
      <p className="empty-state__title">Ese kaomoji todavía es un secreto.</p>
      <p className="empty-state__text">
        ¿Me ayudas a encontrarlo?{' '}
        <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
          Propónmelo en GitHub
          <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
        </a>
        .
      </p>
    </div>
  );
}

export default EmptyState;

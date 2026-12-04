import type { Kaomoji } from '../../types/kaomoji';
import KaomojiCard from '../KaomojiCard/KaomojiCard';
import './KaomojiGrid.scss';

interface KaomojiGridProps {
  kaomojiList: Kaomoji[];
  onCopy: (text: string) => void;
}

function getResultsLabel(count: number): string {
  return count === 1 ? '1 kaomoji' : `${count} kaomojis`;
}

function KaomojiGrid({ kaomojiList, onCopy }: KaomojiGridProps) {
  return (
    <section className="kaomoji-grid" aria-labelledby="kaomoji-grid-heading">
      <h2 id="kaomoji-grid-heading" className="visually-hidden">
        Lista de kaomojis
      </h2>

      {/* POR QUÉ: `role="status"` hace que el lector de pantalla anuncie
          cuántos resultados quedan mientras se escribe en el buscador. */}
      <p className="kaomoji-grid__count" role="status">
        {getResultsLabel(kaomojiList.length)}
      </p>

      <ul className="kaomoji-grid__list">
        {kaomojiList.map((kaomoji) => (
          <li key={kaomoji.id} className="kaomoji-grid__item">
            <KaomojiCard kaomoji={kaomoji} onCopy={onCopy} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default KaomojiGrid;

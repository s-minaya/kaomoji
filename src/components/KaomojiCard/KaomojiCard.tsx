import type { Kaomoji } from '../../types/kaomoji';
import './KaomojiCard.scss';

interface KaomojiCardProps {
  kaomoji: Kaomoji;
  onCopy: (text: string) => void;
}

function KaomojiCard({ kaomoji, onCopy }: KaomojiCardProps) {
  // POR QUÉ: los lectores de pantalla leen los kaomojis símbolo a símbolo
  // ("paréntesis, letra griega…"). Con la descripción se entiende qué es.
  const accessibleLabel = `Copiar kaomoji: ${kaomoji.description}`;

  function handleClick() {
    onCopy(kaomoji.text);
  }

  return (
    <button
      type="button"
      className="kaomoji-card"
      aria-label={accessibleLabel}
      onClick={handleClick}
    >
      <span className="kaomoji-card__text">{kaomoji.text}</span>
    </button>
  );
}

export default KaomojiCard;

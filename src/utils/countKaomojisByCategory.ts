import type { CategoryId, Kaomoji } from '../types/kaomoji';

// POR QUÉ: los chips del filtro muestran cuántos kaomojis hay en cada
// categoría. Se cuenta a partir de los datos para que nunca se desfase.
export function countKaomojisByCategory(
  kaomojiList: Kaomoji[],
  categoryId: CategoryId,
): number {
  return kaomojiList.filter((kaomoji) => kaomoji.categoryId === categoryId).length;
}

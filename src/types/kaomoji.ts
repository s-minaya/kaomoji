// ═══════════════════════════════════════════════════════════════
// TIPOS DE LOS DATOS
// ═══════════════════════════════════════════════════════════════

// POR QUÉ: una unión de literales en vez de `string`. Si alguien escribe
// `categoryId: 'cats'` en los datos, TypeScript da error al compilar.
export type CategoryId =
  | 'happy'
  | 'love'
  | 'sad'
  | 'angry'
  | 'surprised'
  | 'shy'
  | 'greeting'
  | 'cat'
  | 'bear'
  | 'animals'
  | 'table-flip'
  | 'shrug'
  | 'sleepy'
  | 'food'
  | 'music'
  | 'dev';

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Kaomoji {
  id: string;
  text: string;
  categoryId: CategoryId;
  // POR QUÉ: los lectores de pantalla leen los kaomojis símbolo a símbolo.
  // Esta descripción en español se usa en el aria-label del botón.
  description: string;
  keywords: string[];
}

// POR QUÉ: el filtro puede estar en una categoría concreta o en "Todas".
export type CategoryFilterValue = CategoryId | 'all';

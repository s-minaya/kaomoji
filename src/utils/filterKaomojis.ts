import { categoryList } from '../data/categories';
import type { CategoryFilterValue, CategoryId, Kaomoji } from '../types/kaomoji';
import { normalizeText } from './normalizeText';

export interface KaomojiFilters {
  searchText: string;
  categoryId: CategoryFilterValue;
}

function getCategoryName(categoryId: CategoryId): string {
  const category = categoryList.find((item) => item.id === categoryId);
  return category ? category.name : '';
}

// POR QUÉ: se busca en las keywords, en la descripción y en el nombre de
// la categoría, todo junto y normalizado, para comparar una sola vez.
function getSearchableText(kaomoji: Kaomoji): string {
  const searchableParts = [
    ...kaomoji.keywords,
    kaomoji.description,
    getCategoryName(kaomoji.categoryId),
  ];
  return normalizeText(searchableParts.join(' '));
}

// POR QUÉ: la búsqueda se parte en palabras y tienen que aparecer todas.
// Así "oso feliz" encuentra el oso feliz, y no todos los osos más todo
// lo que sea feliz.
function matchesSearch(kaomoji: Kaomoji, searchWordList: string[]): boolean {
  const searchableText = getSearchableText(kaomoji);
  return searchWordList.every((word) => searchableText.includes(word));
}

function matchesCategory(kaomoji: Kaomoji, categoryId: CategoryFilterValue): boolean {
  const isAllCategories = categoryId === 'all';
  return isAllCategories || kaomoji.categoryId === categoryId;
}

export function filterKaomojis(
  kaomojiList: Kaomoji[],
  filters: KaomojiFilters,
): Kaomoji[] {
  const normalizedSearch = normalizeText(filters.searchText);
  const searchWordList = normalizedSearch.split(/\s+/).filter((word) => word !== '');

  return kaomojiList.filter(
    (kaomoji) =>
      matchesCategory(kaomoji, filters.categoryId) &&
      matchesSearch(kaomoji, searchWordList),
  );
}

import { describe, expect, it } from 'vitest';
import { categoryList } from './categories';
import { kaomojiList } from './kaomojis';

const MIN_KAOMOJIS_TOTAL = 200;
const MIN_KAOMOJIS_PER_CATEGORY = 10;
const EXPECTED_CATEGORY_COUNT = 16;

function findDuplicates(valueList: string[]): string[] {
  const seenValues = new Set<string>();
  const duplicateValues = new Set<string>();

  for (const value of valueList) {
    if (seenValues.has(value)) {
      duplicateValues.add(value);
    }
    seenValues.add(value);
  }
  return [...duplicateValues];
}

describe('datos de kaomojis', () => {
  it(`tiene ${EXPECTED_CATEGORY_COUNT} categorías sin ids repetidos`, () => {
    const categoryIdList = categoryList.map((category) => category.id);
    expect(categoryList).toHaveLength(EXPECTED_CATEGORY_COUNT);
    expect(findDuplicates(categoryIdList)).toEqual([]);
  });

  it(`tiene ${MIN_KAOMOJIS_TOTAL} kaomojis o más`, () => {
    expect(kaomojiList.length).toBeGreaterThanOrEqual(MIN_KAOMOJIS_TOTAL);
  });

  it('no tiene ids duplicados', () => {
    const idList = kaomojiList.map((kaomoji) => kaomoji.id);
    expect(findDuplicates(idList)).toEqual([]);
  });

  it('no tiene textos duplicados', () => {
    const textList = kaomojiList.map((kaomoji) => kaomoji.text);
    expect(findDuplicates(textList)).toEqual([]);
  });

  it('cada id empieza por su categoría', () => {
    const wrongIdList = kaomojiList
      .filter((kaomoji) => !kaomoji.id.startsWith(`${kaomoji.categoryId}-`))
      .map((kaomoji) => kaomoji.id);
    expect(wrongIdList).toEqual([]);
  });

  it('cada categoryId existe en la lista de categorías', () => {
    const validCategoryIdList: string[] = categoryList.map((category) => category.id);
    const unknownCategoryList = kaomojiList.filter(
      (kaomoji) => !validCategoryIdList.includes(kaomoji.categoryId),
    );
    expect(unknownCategoryList).toEqual([]);
  });

  it.each(categoryList)(
    `la categoría $name tiene ${MIN_KAOMOJIS_PER_CATEGORY} kaomojis o más`,
    (category) => {
      const categoryKaomojiList = kaomojiList.filter(
        (kaomoji) => kaomoji.categoryId === category.id,
      );
      expect(categoryKaomojiList.length).toBeGreaterThanOrEqual(
        MIN_KAOMOJIS_PER_CATEGORY,
      );
    },
  );

  it('cada kaomoji tiene texto, descripción y keywords', () => {
    const incompleteKaomojiList = kaomojiList.filter(
      (kaomoji) =>
        kaomoji.text.trim() === '' ||
        kaomoji.description.trim() === '' ||
        kaomoji.keywords.length === 0,
    );
    expect(incompleteKaomojiList).toEqual([]);
  });
});

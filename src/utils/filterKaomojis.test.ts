import { describe, expect, it } from 'vitest';
import type { Kaomoji } from '../types/kaomoji';
import { filterKaomojis } from './filterKaomojis';

// POR QUÉ: datos pequeños y controlados en vez de la lista real, para que
// el test no se rompa cada vez que se añade un kaomoji.
const testKaomojiList: Kaomoji[] = [
  {
    id: 'love-01',
    text: '(♥ω♥*)',
    categoryId: 'love',
    description: 'ojos de corazón',
    keywords: ['corazón', 'amor'],
  },
  {
    id: 'bear-01',
    text: 'ʕ•ᴥ•ʔ',
    categoryId: 'bear',
    description: 'oso',
    keywords: ['oso', 'peluche'],
  },
  {
    id: 'bear-02',
    text: 'ʕ≧ᴥ≦ʔ',
    categoryId: 'bear',
    description: 'oso feliz',
    keywords: ['oso', 'feliz'],
  },
  {
    id: 'happy-01',
    text: '(＾▽＾)',
    categoryId: 'happy',
    description: 'cara feliz',
    keywords: ['feliz', 'sonrisa'],
  },
];

function getIdList(kaomojiList: Kaomoji[]): string[] {
  return kaomojiList.map((kaomoji) => kaomoji.id);
}

describe('filterKaomojis', () => {
  it('devuelve todos si no hay búsqueda y la categoría es "all"', () => {
    const result = filterKaomojis(testKaomojiList, { searchText: '', categoryId: 'all' });
    expect(result).toHaveLength(testKaomojiList.length);
  });

  it('filtra por texto sin importar tildes ni mayúsculas', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: 'CORAZON',
      categoryId: 'all',
    });
    expect(getIdList(result)).toEqual(['love-01']);
  });

  it('busca también en el nombre visible de la categoría', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: 'osos',
      categoryId: 'all',
    });
    expect(getIdList(result)).toEqual(['bear-01', 'bear-02']);
  });

  it('filtra por categoría', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: '',
      categoryId: 'happy',
    });
    expect(getIdList(result)).toEqual(['happy-01']);
  });

  it('combina la búsqueda y la categoría', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: 'feliz',
      categoryId: 'bear',
    });
    expect(getIdList(result)).toEqual(['bear-02']);
  });

  it('exige que aparezcan todas las palabras de la búsqueda', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: 'oso feliz',
      categoryId: 'all',
    });
    expect(getIdList(result)).toEqual(['bear-02']);
  });

  it('devuelve una lista vacía si nada coincide', () => {
    const result = filterKaomojis(testKaomojiList, {
      searchText: 'dinosaurio',
      categoryId: 'all',
    });
    expect(result).toEqual([]);
  });
});

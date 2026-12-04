import { describe, expect, it } from 'vitest';
import { normalizeText } from './normalizeText';

describe('normalizeText', () => {
  it('quita las tildes', () => {
    expect(normalizeText('corazón')).toBe('corazon');
    expect(normalizeText('Vergüenza')).toBe('verguenza');
  });

  it('pasa el texto a minúsculas', () => {
    expect(normalizeText('GATO')).toBe('gato');
  });

  it('quita los espacios de los extremos', () => {
    expect(normalizeText('  oso  ')).toBe('oso');
  });

  it('trata la ñ como una n', () => {
    expect(normalizeText('Niño')).toBe('nino');
  });
});

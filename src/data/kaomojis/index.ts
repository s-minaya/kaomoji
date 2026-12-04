import type { Kaomoji } from '../../types/kaomoji';
import { angryKaomojis } from './angry';
import { animalsKaomojis } from './animals';
import { bearKaomojis } from './bear';
import { catKaomojis } from './cat';
import { devKaomojis } from './dev';
import { foodKaomojis } from './food';
import { greetingKaomojis } from './greeting';
import { happyKaomojis } from './happy';
import { loveKaomojis } from './love';
import { musicKaomojis } from './music';
import { sadKaomojis } from './sad';
import { shrugKaomojis } from './shrug';
import { shyKaomojis } from './shy';
import { sleepyKaomojis } from './sleepy';
import { surprisedKaomojis } from './surprised';
import { tableFlipKaomojis } from './tableFlip';

// POR QUÉ: un archivo por categoría para que cada uno sea corto y quien
// proponga un kaomoji sepa exactamente dónde añadirlo. Aquí se juntan
// todos en una sola lista, en el mismo orden que las categorías.
// TODO(nayami): cuando empiece el teclado Android, mover los datos a una
// carpeta compartida (/data) para que la web y el teclado usen la misma fuente.
export const kaomojiList: Kaomoji[] = [
  ...happyKaomojis,
  ...loveKaomojis,
  ...sadKaomojis,
  ...angryKaomojis,
  ...surprisedKaomojis,
  ...shyKaomojis,
  ...greetingKaomojis,
  ...catKaomojis,
  ...bearKaomojis,
  ...animalsKaomojis,
  ...tableFlipKaomojis,
  ...shrugKaomojis,
  ...sleepyKaomojis,
  ...foodKaomojis,
  ...musicKaomojis,
  ...devKaomojis,
];

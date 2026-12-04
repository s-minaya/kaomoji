// POR QUÉ: la gente busca "corazon" sin tilde (sobre todo en el móvil) y
// tiene que encontrar igual los kaomojis de "corazón".
// `normalize('NFD')` separa cada letra de su tilde ("ó" → "o" + "´") y
// la expresión regular quita esas marcas.
// OJO: la ñ también se separa ("ñ" → "n" + "~"), así que "nino" encuentra
// "niño". Para un buscador es justo lo que se espera.
const DIACRITIC_MARKS = /\p{Diacritic}/gu;

export function normalizeText(text: string): string {
  return text.normalize('NFD').replace(DIACRITIC_MARKS, '').toLowerCase().trim();
}

import type { Category } from '../types/kaomoji';

// POR QUÉ: el orden de este array es el orden en que se muestran los
// filtros. Empieza por las emociones, que es lo que más se busca.
export const categoryList: Category[] = [
  { id: 'happy', name: 'Alegría' },
  { id: 'love', name: 'Amor' },
  { id: 'sad', name: 'Tristeza' },
  { id: 'angry', name: 'Enfado' },
  { id: 'surprised', name: 'Sorpresa' },
  { id: 'shy', name: 'Vergüenza' },
  { id: 'greeting', name: 'Saludos' },
  { id: 'cat', name: 'Gatos' },
  { id: 'bear', name: 'Osos' },
  { id: 'animals', name: 'Otros animales' },
  { id: 'table-flip', name: 'Mesas voladoras' },
  { id: 'shrug', name: 'Me da igual' },
  { id: 'sleepy', name: 'Sueño' },
  { id: 'food', name: 'Comida' },
  { id: 'music', name: 'Música y baile' },
  { id: 'dev', name: 'Programación' },
];

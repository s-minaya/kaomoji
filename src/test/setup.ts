import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// POR QUÉ: no usamos los globals de Vitest, así que Testing Library no
// limpia el DOM sola. Lo hacemos aquí para que cada test empiece de cero.
afterEach(() => {
  cleanup();
});

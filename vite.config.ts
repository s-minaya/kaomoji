import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // POR QUÉ: GitHub Pages sirve el proyecto en /kaomoji/, no en la raíz
  // del dominio. Sin esto, el navegador buscaría los archivos en /assets/.
  // TODO(nayami): cambiar a '/' cuando la web se mueva a nayami.dev.
  base: '/kaomoji/',

  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // POR QUÉ: deshace los `vi.spyOn` después de cada test, para que un
    // portapapeles simulado que falla no contamine el test siguiente.
    restoreMocks: true,
    // POR QUÉ: Vitest no procesa CSS por defecto, pero algunos componentes
    // importan .scss. Así los tests no dependen de los estilos.
    css: false,
  },
});

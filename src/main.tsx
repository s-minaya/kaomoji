import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// POR QUÉ: las fuentes se sirven desde el propio proyecto con @fontsource.
// Así no se hace ninguna petición a Google Fonts y se cumple la promesa
// de privacidad. Solo se importan los pesos que se usan.
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/pixelify-sans/400.css';
import '@fontsource/pixelify-sans/700.css';

import App from './components/App/App';
import './styles/global.scss';

const rootElement = document.getElementById('root');

// OJO: si index.html no tuviera el div#root, la app no podría arrancar.
// Mejor un error claro que una pantalla en blanco sin pistas.
if (!rootElement) {
  throw new Error('Root element #root not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

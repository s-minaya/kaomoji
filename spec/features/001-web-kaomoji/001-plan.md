# 001: Plan técnico de la web de kaomojis

> Spec: [001-spec.md](001-spec.md) · Tareas: [001-tasks.md](001-tasks.md)
> Escrito el 2026-12-04. **Excepción a AGENTS.md:** la usuaria pidió no parar en los checkpoints 1 y 2 (estaba descansando). Las decisiones de este plan se tomaron sin consultarla y están marcadas con **⚠️ Revisar** cuando conviene que las mire.

## 1. Resumen
Una SPA de una sola pantalla hecha con Vite + React + TypeScript. Los datos son módulos TypeScript tipados, la lógica de búsqueda y filtro son funciones puras en `utils/`, el portapapeles vive en un hook propio y los estilos son SASS con BEM y tokens de marca. Se despliega en GitHub Pages con un workflow de GitHub Actions que antes de publicar pasa lint, typecheck, tests y build.

## 2. Versiones instaladas (comprobadas con `npm view` el 2026-12-04)
| Paquete | Versión | Nota |
|---|---|---|
| vite | 8.4.x | Plantilla `create-vite` 9.4.0 (`react-ts`). |
| react / react-dom | 19.3.x | |
| @vitejs/plugin-react | 6.3.x | |
| typescript | **6.0.3** | ⚠️ Revisar. La plantilla trae TypeScript 7.0.2, pero `typescript-eslint` 8.74 solo admite `typescript >=4.8.4 <6.1.0`. Se elige la última 6.0 para que ESLint funcione sin warnings de versión. Cuando `typescript-eslint` soporte la 7, se actualiza. |
| sass | 1.108.x | |
| @fontsource/pixelify-sans, @fontsource/inter | 5.3.x | |
| vitest | 5.1.x | |
| @testing-library/react, user-event, jest-dom, dom | 16.3.x, 14.6.x, 8.0.x, 10.4.x | `@testing-library/dom` es dependencia *peer* obligatoria de `@testing-library/react`. |
| jsdom | **29.1.x** | ⚠️ Revisar. La última (31) exige Node ≥ 22.22.2 y en local hay 22.17.1. La 29 es la más reciente compatible. |
| eslint | 10.x | Con `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` y `globals`. |
| prettier | 3.10.x | |
| @types/node | 22.x | Tipos de la versión de Node que se usa en local y en CI. |

### Decisión: ESLint en lugar de oxlint
La plantilla actual de Vite ya no trae ESLint: trae **oxlint**. `tech-stack.md` pide **ESLint con `typescript-eslint`**, así que se quita oxlint y se pone la configuración de ESLint que traía la plantilla de Vite hasta ahora: `@eslint/js` + `typescript-eslint` + `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh` + `globals`. Esos cinco paquetes son "la config de la plantilla de Vite" que nombra el tech stack; no hay ninguna otra dependencia nueva.

### Propuestas de dependencias (no instaladas)
- `eslint-config-prettier`: no hace falta ahora, porque las reglas recomendadas de ESLint y `typescript-eslint` no incluyen reglas de formato. Si algún día se añaden reglas de estilo, se propone.

## 3. Estructura
Sigue la de `tech-stack.md` con tres ajustes (explicados abajo):

```
kaomoji/
├─ .github/workflows/deploy.yml
├─ notas/                         # nota de Obsidian (en .gitignore)
├─ public/
│  ├─ favicon.svg                 # favicon pixel
│  └─ og-image.png                # 1200×627 para LinkedIn
├─ spec/
├─ src/
│  ├─ components/
│  │  ├─ App/                     # composición y estado de la página
│  │  ├─ Header/
│  │  ├─ SearchBar/
│  │  ├─ CategoryFilter/
│  │  ├─ KaomojiGrid/
│  │  ├─ KaomojiCard/
│  │  ├─ EmptyState/              # (ajuste 1)
│  │  ├─ CopyToast/
│  │  ├─ Footer/
│  │  ├─ CatEars/                 # (ajuste 4) cascos de gato pixel sobre el título
│  │  └─ SocialIcon/              # (ajuste 3) SVG en línea del pie
│  ├─ data/
│  │  ├─ categories.ts
│  │  ├─ kaomojis/                # (ajuste 2) un archivo por categoría + index.ts
│  │  └─ links.ts                 # URLs del repo y de las redes
│  ├─ hooks/useCopyToClipboard.ts
│  ├─ styles/ (_tokens.scss, _breakpoints.scss, _mixins.scss, global.scss)
│  ├─ test/setup.ts
│  ├─ types/kaomoji.ts
│  ├─ utils/ (normalizeText.ts, filterKaomojis.ts, countKaomojisByCategory.ts)
│  └─ main.tsx
└─ README.md
```

1. **`EmptyState`**: el mensaje de "sin resultados" es un componente aparte para que `KaomojiGrid` solo pinte la rejilla.
2. **`data/kaomojis/` con un archivo por categoría** en vez de un único `kaomojis.ts`: con más de 200 objetos, un archivo único pasaría de 1.500 líneas tras Prettier. Así cada archivo es corto y quien proponga un kaomoji sabe exactamente dónde añadirlo (`src/data/kaomojis/cat.ts`). `index.ts` los junta en `kaomojiList`.
3. **`SocialIcon`**: los iconos SVG del pie van en un componente propio para no llenar `Footer` de trazados.
4. **`CatEars`**: el detalle de marca (los cascos de gato con neón de Yami) es un SVG propio para que `Header` siga siendo corto.

## 4. Datos
```ts
type CategoryId = 'happy' | 'love' | … | 'dev'   // unión de literales
interface Category { id: CategoryId; name: string }
interface Kaomoji {
  id: string            // `${categoryId}-NN`, por ejemplo 'cat-03'
  text: string
  categoryId: CategoryId
  description: string   // en español, para el aria-label
  keywords: string[]    // en español, para la búsqueda
}
```
- **Por qué una unión de literales:** si alguien escribe `categoryId: 'cats'`, TypeScript da error al compilar. Es lo que pide la spec y es TypeScript sencillo.
- **`aria-label` a partir de un campo `description`** (opción que dejaba abierta la spec): el primer keyword daría etiquetas pobres ("Copiar kaomoji: feliz" para un oso). Con `description` el lector de pantalla dice "Copiar kaomoji: oso feliz".
- **ids `categoria-NN`:** explícitos y estables. Los nuevos se añaden al final de cada archivo sin renumerar.
- **Composición propia:** la lista la he compuesto a mano, combinando ojos, bocas, brazos y caras clásicas que forman parte de la cultura común de internet. No se ha copiado la colección de ninguna web ni se ha hecho ninguna petición a internet para hacerla.
- `TODO(nayami)` en `data/kaomojis/index.ts`: mover los datos a `/data` compartido cuando empiece el teclado Android.

## 5. Búsqueda y filtro
- `normalizeText(text)`: `normalize('NFD')` + quitar los diacríticos (`\p{Diacritic}`) + minúsculas + `trim`. "Corazón" → "corazon".
  - **OJO:** la `ñ` también se descompone (`n` + virgulilla), así que "nino" encuentra "niño". Es lo que espera la mayoría de la gente al buscar en el móvil.
- `filterKaomojis(kaomojiList, { searchText, categoryId })`:
  - `categoryId` es `CategoryId | 'all'`.
  - Texto buscable de cada kaomoji = `keywords` + `description` + nombre de la categoría, normalizado.
  - **Ajuste sobre la spec:** además de keywords y categoría, también se busca en `description` (es texto en español escrito para eso). ⚠️ Revisar.
  - La búsqueda se parte en palabras y **todas** tienen que aparecer: "oso feliz" encuentra el oso feliz y no todos los osos ni todo lo feliz.
- Sin `useMemo`: filtrar ~220 elementos en cada pulsación cuesta microsegundos. Se explica en la nota como optimización prematura evitada.
- Contadores del filtro: total de cada categoría (no cambian al buscar), calculados con `countKaomojisByCategory`.

## 6. Copiar al portapapeles
- Hook `useCopyToClipboard()` → `{ copyStatus, copiedText, copyCount, copyText, resetCopyStatus }`.
  - Cada copia lleva un id (`latestRequestIdRef`): si se pulsan dos kaomojis seguidos, solo cuenta el resultado de la última y no se pisan los avisos ni los temporizadores (corrección de la revisión de código).
  - `copyCount` se usa como `key` del mensaje para que el lector de pantalla lo anuncie en cada copia.
  - `copyStatus`: `'idle' | 'success' | 'error'`.
  - `copyText` es `async` con `try/catch`: si `navigator.clipboard` no existe (navegador antiguo o HTTP) lanza un error a propósito para ir por el mismo camino que un permiso denegado.
  - Éxito: estado `success` y se vuelve a `idle` a los 2 s (`COPY_FEEDBACK_DURATION_MS`). El temporizador se limpia en cada copia nueva y al desmontar.
  - Error: estado `error` **sin cierre automático**, para que dé tiempo a copiar a mano.
- **Plan B:** el aviso de error dice el texto de la spec y muestra el kaomoji en un elemento con `-webkit-user-select: all` y `user-select: all` (un toque lo selecciona entero; Safari necesita el prefijo), más un botón "Cerrar". Al aparecer, el foco va a "Cerrar"; Escape lo cierra y el foco vuelve a la tecla. Solo el aviso de error recibe toques (`pointer-events`). **No se usa `document.execCommand('copy')`**: está obsoleto y la spec pide el aviso.
- `CopyToast` es una región `aria-live="polite"` que **siempre está en el DOM** (si se monta a la vez que el mensaje, algunos lectores no lo anuncian). El kaomoji de "¡Copiado! (๑˃ᴗ˂)ﻭ" va en un `span` con `aria-hidden` para que el lector diga "¡Copiado!" y no lea símbolo a símbolo.

## 7. Componentes y accesibilidad
- `header` (Header), `main` (buscador, filtro, rejilla, estado vacío), `footer` (Footer con `nav aria-label="Redes de nayami.dev"`).
- **Filtro:** grupo de `<button aria-pressed>` dentro de `role="group"` con `aria-label`. No es un `nav` porque no lleva a otras páginas: filtra el contenido. El `nav` semántico se usa en los enlaces del pie.
- **Rejilla:** `<ul>` de `<li>` con un `<button>` por kaomoji (`aria-label="Copiar kaomoji: …"`). Un `<h2>` visualmente oculto y un contador "N kaomojis" con `role="status"` para que el lector anuncie cuántos resultados quedan al buscar.
- **Buscador:** `<label>` visualmente oculto + `input type="search"`. Se envuelve en el elemento HTML `<search>`, que equivale al *landmark* `role="search"`.
- Foco visible con `:focus-visible` (contorno amarillo de 3 px sobre fondo oscuro), `prefers-reduced-motion` desactiva animaciones y transiciones, `lang="es"`.
- **Contraste** (calculado con la fórmula WCAG con un script de Node el 2026-12-04): texto sobre fondo 17,37:1 y sobre superficie 15,27:1; texto secundario sobre fondo 8,16:1 y sobre superficie 7,17:1; rosa sobre fondo 6,82:1; cian sobre fondo 12,58:1 y sobre superficie 11,06:1; amarillo (foco) sobre superficie 12,28:1; texto oscuro sobre el chip amarillo activo 13,97:1 y sobre el botón cian 12,58:1. Con las scanlines, el peor caso del texto principal es ≈ 16,9:1. Todo por encima de 4,5:1.
- Enlaces externos con `target="_blank"`, `rel="noopener noreferrer"` y un texto oculto "(se abre en una pestaña nueva)".

## 8. Estilos (Noche CRT + BEM)
- `_tokens.scss`: colores, fuentes, tamaños, espaciados, bordes, sombras pixel y duraciones. Ningún valor suelto en los componentes.
- `_mixins.scss`: `pixel-border` (borde "escalonado" con `box-shadow`), `visually-hidden` y `focus-ring`.
- `_breakpoints.scss`: mixin `from($breakpoint)` mobile-first (`sm` 480, `md` 768, `lg` 1024).
- Rejilla: `grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr))` → 2 columnas a 320 px (con 8,5rem caía a 1 columna, comprobado en captura) y 7 en escritorio. Contenedor máximo de 72rem centrado.
- **Movimiento:** las animaciones y transiciones van dentro de un mixin `motion-safe` (`prefers-reduced-motion: no-preference`). Es el patrón inverso al habitual `reduce { animation: none }`, que con selectores de clase obligaría a usar `!important`.

### 8.1 Dirección de diseño (añadida durante la implementación)
La coordinadora pidió que la web tuviera la personalidad de nayami.dev y no pareciera una plantilla genérica. Se aplicó así:
| Pieza | Cómo |
|---|---|
| Pantalla de inicio | "Press start." en cian con un cursor de bloque dibujado con CSS que parpadea con `steps(1)`. Con movimiento reducido se queda fijo. |
| Bordes pixel | Mixin `pixel-border`: cuatro `box-shadow` duros (uno por lado) que dejan las esquinas "escalonadas". Ningún `border-radius`. |
| CRT | `repeating-linear-gradient` de líneas casi transparentes en el fondo del `body`, por detrás del contenido. |
| Teclas | Cada kaomoji es una tecla: borde pixel + "lateral" con sombra dura. Al pasar el ratón o enfocar sube 2 px y el lateral se vuelve rosa; al pulsar se hunde. |
| Aviso de copiado | Caja de diálogo de videojuego: borde pixel cian, Pixelify Sans. El de error, con borde rosa. |
| Filtros | Selector de nivel: Pixelify, borde pixel y el activo en amarillo con texto oscuro. |
| Marca | `CatEars`: cascos de gato pixel en cian (interior rosa) con un `drop-shadow` neón sutil, del mismo ancho que la palabra "Kaomojis" (medido en `em`). |
| Título | Pixelify Sans con sombra dura rosa de un "píxel". |

Lo que se evitó a propósito: degradados de fondo, blobs, glassmorphism, sombras difusas grandes (la única es el brillo neón de los cascos), emojis como iconos, hero centrado con botón y bordes redondeados.
- Fila de categorías: `overflow-x: auto` dentro de su contenedor en móvil, `flex-wrap: wrap` desde `md`.
- **Fuente de los kaomojis:** pila del sistema de `tech-stack.md` ampliada con fuentes japonesas del sistema (`"Hiragino Sans"`, `"Yu Gothic UI"`), porque Inter y Pixelify no tienen glifos como ʕ ᴥ ┻.
- Fuentes con `@fontsource` (incluye `font-display: swap`): Pixelify Sans 400/700 e Inter 400/600.

## 9. HTML, SEO y favicon
- `index.html`: `lang="es"`, `<title>Kaomojis · nayami.dev</title>`, `meta description`, `theme-color`, Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:image` con ancho y alto, `og:locale`) y `twitter:card`.
- Para la descripción se reutiliza el subtítulo aprobado de la spec, así no se inventan textos.
- `favicon.svg` pixel art hecho a mano (`shape-rendering="crispEdges"`).
- `og-image.png` de 1200×627: generado con una captura de Edge en modo *headless* (controlado por el protocolo DevTools desde un script de Node fuera del repo) de una página HTML con las fuentes y la paleta de la marca. No añade dependencias. Usa solo textos aprobados de la spec.
- `og:url` y `og:image` son absolutas a `https://s-minaya.github.io/kaomoji/`. ⚠️ Revisar si cambia el nombre del repo.

## 10. Textos de interfaz que no están en la spec
La spec aprueba los textos de cabecera, pie y avisos, y esos van **tal cual**. Para el resto había que poner algo: son cortos y con su voz (cómplice y un punto misteriosa), siguiendo la dirección de diseño. ⚠️ Revisar:
| Dónde | Texto |
|---|---|
| Etiqueta del bloque del teclado | "Próximo nivel" (la web es el nivel 1; el teclado, el siguiente) |
| Label del buscador (oculto) | "Buscar kaomojis" |
| Placeholder del buscador | "Busca un kaomoji… (prueba: gato, café, bug)" |
| Grupo de filtros (oculto) | "Filtrar por categoría" |
| Chip de todas | "Todas" |
| Contador | "N kaomojis" / "1 kaomoji" |
| Encabezado de la rejilla (oculto) | "Lista de kaomojis" |
| Sin resultados | "(・・ ) ?" + "Ese kaomoji todavía es un secreto." + "¿Me ayudas a encontrarlo? Propónmelo en GitHub." (enlace a issues) |
| Botón del plan B | "Cerrar" |
| Enlaces externos (oculto) | "(se abre en una pestaña nueva)" |
| Nav del pie (oculto) | "Redes de nayami.dev" |
| Código fuente | "Código fuente" (lo nombra la spec) |

## 11. Enlaces
- `src/data/links.ts` centraliza las URLs: repo `https://github.com/s-minaya/kaomoji`, issues y las redes de la spec.
- **LinkedIn: fuera** con `TODO(nayami): añadir URL de LinkedIn`. No se ha inventado.
- El nombre del repo (`s-minaya/kaomoji`) sale de `tech-stack.md`, que pide confirmarlo. ⚠️ Revisar.

## 12. Tests (Vitest + Testing Library + jsdom)
| Archivo | Qué comprueba |
|---|---|
| `utils/normalizeText.test.ts` | Quita tildes, pasa a minúsculas, recorta espacios. |
| `utils/filterKaomojis.test.ts` | Por texto (sin tildes), por categoría, combinados, por nombre de categoría y sin resultados. |
| `data/kaomojis.test.ts` | Sin `id` ni `text` duplicados, 16 categorías, 10 o más por categoría, 200 o más en total, cada `categoryId` existe y nadie tiene keywords vacíos. |
| `hooks/useCopyToClipboard.test.ts` | Éxito (portapapeles simulado) con vuelta a `idle` a los 2 s, fallo del permiso, navegador sin portapapeles y dos copias seguidas que terminan desordenadas. |
| `components/App/App.test.tsx` | Integración: copiar muestra "¡Copiado!", un fallo muestra el plan B con foco y Escape, el aviso se vuelve a anunciar, buscar sin resultados muestra el estado vacío y el filtro se combina con la búsqueda. |

## 13. Scripts
| Script | Comando | Nota |
|---|---|---|
| `dev` | `vite` | |
| `build` | `tsc -b && vite build` | El de la plantilla: no se construye si hay errores de tipos. |
| `preview` | `vite preview` | |
| `lint` | `eslint . --max-warnings 0` | Un warning también rompe. |
| `typecheck` | `tsc -b` | Equivale a `tsc --noEmit` (las dos tsconfig ya tienen `noEmit`), pero recorre las *project references* de la plantilla. Con `tsc --noEmit` a secas no comprobaría nada, porque el `tsconfig.json` raíz tiene `"files": []`. |
| `test` | `vitest run` | Una pasada, sin modo vigilancia. |
| `format` | `prettier --write .` | Extra para formatear. |

## 14. Despliegue
- `vite.config.ts`: `base: '/kaomoji/'` con `TODO(nayami)` para cambiarlo al mover la web a nayami.dev.
- `.github/workflows/deploy.yml`: en `push` a `main` y manual (`workflow_dispatch`). Job `build` (checkout v7, setup-node v7 con Node 22 y caché de npm, `npm ci`, lint, typecheck, test, build, configure-pages v6, upload-pages-artifact v5) y job `deploy` (deploy-pages v5). Permisos mínimos (`contents: read`, `pages: write`, `id-token: write`) y `concurrency` para no pisar despliegues.
- **No se ha hecho** `git init`, commit, push ni despliegue: los comandos quedan en el informe y en `estado.md`.

## 15. Riesgos y cosas sin verificar
- **iPhone:** no hay dispositivo. Los glifos raros dependen de las fuentes de iOS. Lo prueba ella.
- **Licencia:** el proyecto es open source pero no tiene archivo `LICENSE`. Elegirla es decisión suya (MIT es lo habitual). El README lo marca como pendiente.
- **Lighthouse:** no está instalado y no se añade como dependencia. Se revisa el build a mano (tamaño, peticiones, meta tags); ella puede pasar Lighthouse desde Chrome DevTools con `npm run preview`.
- **Portapapeles en móvil:** probado en tests con un portapapeles simulado. En real depende de HTTPS (GitHub Pages lo tiene).

## 16. Resultado (2026-12-04)
- **239 kaomojis** en 16 categorías: Alegría 15, Amor 15, Tristeza 15, Enfado 15, Sorpresa 15, Vergüenza 15, Saludos 15, Gatos 16, Osos 15, Otros animales 14, Mesas voladoras 14, Me da igual 15, Sueño 15, Comida 14, Música y baile 15, Programación 16.
- `lint`, `typecheck`, `test` (5 archivos, 49 tests tras la revisión de código) y `build` en verde y sin warnings. Prettier sin cambios pendientes.
- **Revisión de código (8 hallazgos, todos corregidos):** condición de carrera en el portapapeles, prefijo `-webkit-user-select` para iOS, nuevo anuncio en cada copia, `pointer-events` solo en el error, gestión del foco y Escape en el error, hover solo con ratón, `restoreMocks` y valores sueltos a tokens. Detalle en `001-tasks.md` (fase 10).
- Build revisado: rutas con `/kaomoji/`, sin URLs de terceros que se carguen (solo los enlaces del pie y los *namespaces* de SVG que trae React), fuentes en `dist/assets`.
- Capturas con Edge headless a 320, 768, 1200 y 1920 px: sin scroll horizontal (`scrollWidth === clientWidth`), 2 columnas a 320 px, foco amarillo visible en teclas y chips, aviso de copiado que se cierra a los 2 s, plan B y estado vacío.
- **Cambios durante la revisión visual:** `[▓▓▓▓▓▒▒▒]` del kaomoji "compilando" se veía como bloques raros en Windows y se cambió por `[■■■■□□□]`; el kaomoji del aviso se pintaba con Pixelify y ahora usa la pila de fuentes de kaomojis; los cascos se dimensionan en `em` para medir lo mismo que el título.
- En headless, el portapapeles real se deniega (la página no tiene foco de usuario) y saltó el plan B: confirma que nunca falla en silencio. El camino de éxito está cubierto con tests y con un portapapeles simulado en el navegador.


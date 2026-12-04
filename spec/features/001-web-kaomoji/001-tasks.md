# 001: Tareas de la web de kaomojis

> Plan: [001-plan.md](001-plan.md). Se marca `[x]` solo lo que está **verificado** (comando ejecutado o build revisado).

## Fase 0: Planificación
- [x] T01. Escribir `001-plan.md` y `001-tasks.md`.
- [x] T02. ~~Checkpoint 1~~: se salta por petición de la usuaria; las decisiones quedan en el plan con ⚠️ Revisar.

## Fase 1: Proyecto base
- [x] T03. Crear el proyecto con `create-vite` (`react-ts`) en una carpeta temporal y moverlo a la raíz sin tocar `AGENTS.md`, `CLAUDE.md` ni `spec/`.
- [x] T04. Quitar oxlint y los restos de la plantilla (logos, `App.css`, `index.css`, `icons.svg`).
- [x] T05. Instalar las dependencias de `tech-stack.md` con versiones comprobadas en npm.
- [x] T06. Configurar ESLint (flat config), Prettier, Vitest (`jsdom` + setup) y `base: '/kaomoji/'`.
- [x] T07. Scripts `dev`, `build`, `preview`, `lint`, `typecheck`, `test` y `format`.
- [x] T08. `.gitignore` con `node_modules`, `dist` y `notas/`.

## Fase 2: Datos
- [x] T09. Tipos en `src/types/kaomoji.ts` (`CategoryId`, `Category`, `Kaomoji`, `CategoryFilterValue`).
- [x] T10. `src/data/categories.ts` con las 16 categorías de la spec.
- [x] T11. Componer los kaomojis: un archivo por categoría en `src/data/kaomojis/`, 10 o más por categoría, 200 o más en total. **Resultado: 239.**
- [x] T12. Test de datos: sin duplicados, mínimos por categoría y `categoryId` válidos.

## Fase 3: Lógica
- [x] T13. `normalizeText` + test.
- [x] T14. `filterKaomojis` + test (texto, categoría, combinados, sin resultados).
- [x] T15. `countKaomojisByCategory`.
- [x] T16. `useCopyToClipboard` (async/await, plan B, temporizador) + test.

## Fase 4: Estilos base
- [x] T17. `_tokens.scss`, `_breakpoints.scss`, `_mixins.scss` y `global.scss` (reset mínimo, fuentes, foco, `prefers-reduced-motion`).
- [x] T18. Fuentes con `@fontsource` importadas en `main.tsx`.

## Fase 5: Componentes
- [x] T19. `Header` con los textos exactos de la spec, cursor de bloque y `CatEars` (dirección de diseño).
- [x] T20. `SearchBar` con label oculto.
- [x] T21. `CategoryFilter` con contadores, `aria-pressed` y scroll horizontal en móvil.
- [x] T22. `KaomojiCard` (`<button>` + `aria-label`).
- [x] T23. `KaomojiGrid` + contador con `role="status"`.
- [x] T24. `EmptyState` con kaomoji e invitación a proponer.
- [x] T25. `CopyToast` (`aria-live`, éxito y plan B).
- [x] T26. `SocialIcon` + `Footer` con los textos exactos y enlaces (LinkedIn como TODO).
- [x] T27. `App`: estado de búsqueda y filtro, composición de todo.
- [x] T28. Test de integración de `App`.

## Fase 6: HTML, SEO y recursos
- [x] T29. `index.html`: `lang`, title, description, Open Graph, Twitter, theme-color.
- [x] T30. `favicon.svg` pixel.
- [x] T31. `og-image.png` de 1200×627.

## Fase 7: Despliegue y documentación
- [x] T32. `.github/workflows/deploy.yml` con las Actions oficiales.
- [x] T33. `README.md` en español.

## Fase 8: Verificación
- [x] T34. `npm run lint`, `typecheck`, `test` y `build` en verde y sin warnings.
- [x] T35. Revisar el build: rutas con `/kaomoji/`, sin peticiones a terceros, fuentes locales.
- [x] T36. Capturas en local a 320, 768, 1200 y 1920 px con Edge headless (por protocolo DevTools) y revisión visual.
- [x] T37. Buscar en `src/` restos prohibidos: `any`, `!important`, `console.log`, `style=`, `eslint-disable`.

## Fase 9: Cierre
- [x] T38. Nota de Obsidian en `notas/Cómo desarrollé la web de kaomojis.md`.
- [x] T39. Actualizar `../../estado.md`.
- [x] T40. Checkpoint 3 con su permiso (2026-12-04): licencia MIT, `git init`, primer commit, repo público `s-minaya/kaomoji`, Pages con GitHub Actions y push. El workflow pasó lint, typecheck, test, build y deploy. Publicada en https://s-minaya.github.io/kaomoji/ (la página, la imagen OG y el JS responden con 200).

## Fase 10: Correcciones de la revisión de código
- [x] T41. `useCopyToClipboard`: condición de carrera con dos copias seguidas (id de petición en un `useRef`, temporizador limpiado justo antes del nuevo, texto guardado al terminar). Tests que fallan con el código antiguo.
- [x] T42. `-webkit-user-select: all` en el plan B para Safari e iOS (comprobado en el CSS del build).
- [x] T43. El aviso se vuelve a anunciar en cada copia (`key={copyCount}`). Test que falla sin la `key`.
- [x] T44. `pointer-events: auto` solo en el aviso de error: el de éxito ya no tapa las teclas.
- [x] T45. Gestión del foco en el error: foco en "Cerrar", Escape en la caja del aviso y foco de vuelta a la tecla. Test y prueba en Edge.
- [x] T46. Mixin `on-hover` con `@media (hover: hover)` en teclas, filtros y enlaces.
- [x] T47. `restoreMocks: true` en la configuración de Vitest.
- [x] T48. Valores sueltos a tokens (`$touch-target-min`, `$toast-max-width`, `$z-index-toast`, `$text-max-width`, `$icon-size`, `$icon-stroke-width`, `$cursor-width`, `$cursor-height`, `$letter-spacing-*`, `$scanline-thickness`, `$link-underline-offset`).
- [x] T49. Lint, typecheck, test (49), build y `prettier --check` en verde. Nota de Obsidian con la sección de la revisión.

## Pendientes de la usuaria
- [ ] URL de su LinkedIn para el pie (`TODO(nayami)` en `src/data/links.ts`).
- [x] Confirmar el nombre del repo `s-minaya/kaomoji`.
- [x] Licencia: MIT.
- [ ] Probar en su iPhone que los kaomojis se ven completos y que copiar funciona.
- [ ] Pasar Lighthouse con `npm run build && npm run preview`.
- [ ] Revisar las decisiones marcadas con ⚠️ en el plan y los textos de interfaz de la sección 10.
- [ ] Elegir licencia (por ejemplo MIT) y añadir `LICENSE`.

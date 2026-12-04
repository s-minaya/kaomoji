# AGENTS.md: kaomoji

Teclado de kaomojis gratis y open source de **nayami.dev**. La **fase actual** es la **web de kaomojis** (feature 001). Más adelante vendrán el teclado Android y después el de iOS.

## Antes de tocar nada
Lee, en este orden:
1. `../../estilo-de-codigo.md`: su estilo de código y los límites duros. **Obligatorio.**
2. `spec/constitution/mission.md`: para qué existe el proyecto.
3. `spec/constitution/tech-stack.md`: tecnologías, estructura, dependencias permitidas y despliegue.
4. `spec/features/001-web-kaomoji/001-spec.md`: qué hay que construir y los criterios de aceptación.

Contexto de la marca (solo si hace falta): `../../personaje.md` (identidad, paleta y tipografías) y `../../estado.md` (estado general del proyecto nayami.dev).

## Contexto importante
- **Es para hoy.** La web se va a enlazar en su primer post de LinkedIn, que coincide con el momento en que un ayuntamiento la etiqueta por un taller de IA que impartió ella.
- **Ella es junior y está buscando trabajo.** El código tiene que ser de su nivel, limpio y defendible en una entrevista. Un reclutador puede leerlo: nada de malas prácticas (ver `estilo-de-codigo.md`).

## Cómo se trabaja (flujo spec-driven, como en sus otros proyectos)
1. Lee la spec y escribe `001-plan.md` (decisiones técnicas y estructura) y `001-tasks.md` (tareas pequeñas con casillas) en `spec/features/001-web-kaomoji/`.
2. **Checkpoint 1:** enséñale el plan y las tareas, espera su OK y empieza.
3. Implementa las tareas en orden. Por la urgencia, **no hace falta parar en cada tarea**. Marca `[x]` en `001-tasks.md` a medida que cada una queda verificada.
4. **Checkpoint 2:** con la lista de kaomojis completa y la web funcionando en local (`npm run dev`), enséñale el resultado y el listado de categorías.
5. **Checkpoint 3:** antes de crear el repo en GitHub, hacer commit, push o desplegar, **pide permiso explícito**.
6. Despliega, verifica la URL pública y dale el enlace (es el que va en el primer comentario del post).
7. Escribe la **nota de Obsidian** (ver abajo).
8. Actualiza `../../estado.md` (sección Proyectos) con el resultado: URL, repo y pendientes.

## Reglas duras
- **No hacer commit, push, crear repos ni desplegar sin su permiso explícito.**
- **No inventar contenido**: textos de la interfaz, enlaces o datos personales. Los textos aprobados están en la spec. Si falta algo (por ejemplo la URL de su LinkedIn), **pregunta**.
- **No añadir dependencias** fuera de la lista de `tech-stack.md` sin preguntar.
- **La lista de kaomojis la compones tú.** No copies de golpe la colección de otra web.
- **Privacidad:** la web no hace peticiones a terceros. Nada de analítica, cookies ni Google Fonts remotas: las fuentes van alojadas en el propio proyecto.
- Antes de dar algo por terminado: `npm run lint`, `npm run typecheck`, `npm run test` y `npm run build` sin errores ni warnings.

## Nota de Obsidian (entregable obligatorio)
Archivo: `notas/Cómo desarrollé la web de kaomojis.md`. La carpeta `notas/` va en `.gitignore`: es su material de estudio, no se publica.

- **Tono:** narrado en primera persona y con naturalidad, como una desarrolladora que le explica a una compañera cómo hizo el proyecto y por qué. Nada de tono de IA, listas sin alma ni relleno.
- **Formato Obsidian:** frontmatter YAML (`tags`, `fecha`, `estado`), callouts (`> [!tip]`, `> [!warning]`, `> [!question]`), enlaces internos `[[...]]` entre secciones o conceptos si ayudan, y un diagrama Mermaid del flujo de datos (datos → filtro → componentes → portapapeles).
- **Secciones:**
  1. Qué es y por qué existe.
  2. El stack y **por qué cada pieza**, con las alternativas que descarté y por qué.
  3. Estructura de carpetas (árbol comentado).
  4. Recorrido por el código, archivo a archivo: qué hace cada uno y cómo se conectan.
  5. Decisiones clave explicadas: datos tipados, búsqueda sin tildes, portapapeles con async/await y su plan B, `aria-label` en los kaomojis, BEM y tokens, fuentes alojadas en local, tests, despliegue con GitHub Actions.
  6. Accesibilidad: qué se hizo y cómo comprobarlo.
  7. Problemas que surgieron y cómo los resolví.
  8. **Cómo explicarlo en una entrevista:** presentación de 30 segundos + 8-10 preguntas típicas con respuestas. Incluye "¿Usaste IA para hacerlo?" con una respuesta honesta y que juegue a su favor: dirigí el proyecto, revisé y entiendo cada decisión.
  9. Glosario de los conceptos que pueden ser nuevos para una junior.
  10. Próximos pasos (teclado Android y migración a nayami.dev).

## Comandos (una vez creado el proyecto)
```bash
npm run dev        # entorno local
npm run build      # build de producción
npm run preview    # previsualizar el build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest
```

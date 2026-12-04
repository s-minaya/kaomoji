# 001: Web de kaomojis

## Estado
Aprobada el 2026-12-04. **Fecha límite: hoy** (se enlaza en su primer post de LinkedIn).

## Objetivo
Una web de una sola página con una colección amplia de kaomojis organizados por categorías, que se copian con un clic. Anuncia el teclado que viene, invita a proponer kaomojis y respeta la privacidad.

## Público
Gente que llega **desde LinkedIn, casi siempre en el móvil**: perfiles tech y no tech. También reclutadores que miran el código.

## Requisitos funcionales

### R1. Colección de kaomojis
- **Al menos 200 kaomojis** y **al menos 10 por categoría**.
- Categorías (`id` en inglés, nombre visible en español):

| id | Nombre visible |
|---|---|
| `happy` | Alegría |
| `love` | Amor |
| `sad` | Tristeza |
| `angry` | Enfado |
| `surprised` | Sorpresa |
| `shy` | Vergüenza |
| `greeting` | Saludos |
| `cat` | Gatos |
| `bear` | Osos |
| `animals` | Otros animales |
| `table-flip` | Mesas voladoras |
| `shrug` | Me da igual |
| `sleepy` | Sueño |
| `food` | Comida |
| `music` | Música y baile |
| `dev` | Programación |

- Cada kaomoji tiene: `id` único, `text`, `categoryId` y `keywords` (palabras en español para la búsqueda, por ejemplo `["feliz", "sonrisa", "contenta"]`).
- La categoría `dev` es la seña de identidad de nayami.dev: kaomojis con temática de programación (bug, deploy, café, debug…). Puedes crearlos tú.
- Datos tipados en `src/data/` con interfaces de `src/types/`. Un `categoryId` mal escrito tiene que dar error de TypeScript.
- **Verifica que no haya duplicados.** Hay un test que lo comprueba.

### R2. Copiar con un clic
- Cada kaomoji es un `<button>`. Al pulsarlo se copia al portapapeles con `navigator.clipboard.writeText` usando async/await.
- Aviso visual "¡Copiado! (๑˃ᴗ˂)ﻭ" con `aria-live="polite"`, que desaparece solo a los ~2 s.
- **Plan B si el portapapeles falla** (permiso denegado o navegador antiguo): aviso "No he podido copiarlo. Mantén pulsado para copiarlo a mano." y el texto queda seleccionable. **Nunca falla en silencio.**
- `aria-label` descriptivo en cada botón (por ejemplo "Copiar kaomoji: oso feliz"), porque los lectores de pantalla leen los kaomojis símbolo a símbolo. Se genera a partir del primer keyword o de un campo `description`, como se decida en el plan.

### R3. Búsqueda
- Campo de búsqueda con `<label>` (puede ir visualmente oculto), que filtra mientras se escribe.
- Busca en los `keywords` y en el nombre de la categoría.
- **Insensible a tildes y mayúsculas:** "corazon" encuentra "corazón".
- Sin resultados: mensaje amable con un kaomoji y una invitación a proponer el que falta.

### R4. Filtro por categoría
- Chips o botones con "Todas" + cada categoría y su número de kaomojis. Estado activo visible y `aria-pressed`.
- La búsqueda y el filtro se combinan.
- En móvil, la fila de categorías hace scroll horizontal dentro de su contenedor, sin desbordar la página.

### R5. Cabecera
- Etiqueta pequeña: **"Press start."** (en cian y con Pixelify Sans).
- Título: **"Kaomojis"**.
- Subtítulo: **"Todos los kaomojis que necesitas, por categorías. Haz clic y se copian."**
- Bloque del teclado: **"Estoy creando un teclado de kaomojis para el móvil: gratis, open source y sin recoger ni un dato. Primero para Android, después para iPhone."**

### R6. Pie de página
- **"¿Falta alguno? Propónmelo en los comentarios de LinkedIn o abre un issue en GitHub."**, con un enlace a los issues del repo.
- **"Esta web no usa cookies ni recoge datos."**
- **"Hecho por nayami.dev"** + enlaces a redes:
  - Instagram: https://www.instagram.com/nayami.dev/
  - TikTok: https://www.tiktok.com/@nayami.dev
  - YouTube: https://www.youtube.com/@nayamidev
  - X: https://x.com/nayamidev
  - LinkedIn: **pregúntale la URL**
  - Código fuente: el repo de GitHub
- Enlaces externos con `rel="noopener noreferrer"`. Iconos: SVG en línea, sencillos y con `aria-hidden`, más el texto del enlace o un `aria-label`. Sin librería de iconos.

## Requisitos no funcionales
- **Identidad visual:** paleta Noche CRT, Pixelify Sans en títulos e Inter en texto (tokens en `tech-stack.md`). Estética retro pixel y tech-cute: bordes tipo pixel con `box-shadow`, sin degradados genéricos. Solo modo oscuro.
- **Mobile-first y responsive** de 320 a 1920 px. Rejilla de kaomojis adaptable (CSS Grid con `auto-fill`/`minmax`).
- **Accesibilidad:** HTML semántico (`header`, `main`, `nav`, `footer`), foco visible y bien contrastado, navegable con teclado, contraste mínimo 4.5:1, `prefers-reduced-motion` respetado, `lang="es"`.
- **Rendimiento:** sin peticiones a terceros y fuentes con `font-display: swap`. Lighthouse ≥ 90 en Rendimiento, Accesibilidad, Buenas prácticas y SEO (comprobarlo en el build con `npm run preview`).
- **SEO y redes:** `<title>`, `meta description`, Open Graph (`og:title`, `og:description`, `og:url`, `og:type`). **`og:image` de 1200×627 es deseable** para que el enlace se vea bien en LinkedIn. Si no da tiempo, se pregunta y se deja como TODO. Favicon pixel.
- **Calidad:** cumple `estilo-de-codigo.md`. Lint, typecheck, tests y build sin errores ni warnings. Cero `any`, cero `!important`, cero estilos en línea.

## Tests mínimos
- `normalizeText`: quita tildes y pasa a minúsculas.
- `filterKaomojis`: por texto, por categoría, combinados y sin resultados.
- Datos: no hay `id` ni `text` duplicados, cada categoría tiene 10 o más kaomojis y cada `categoryId` existe.
- `useCopyToClipboard` o `KaomojiCard`: éxito (portapapeles simulado) y fallo (muestra el plan B).

## Fuera de alcance (ahora)
- Favoritos, historial, modo claro, varios idiomas, formulario propio para proponer kaomojis, analítica.
- El teclado Android o iOS (features futuras).

## TODO conocidos
- `TODO(nayami)`: cuando empiece el teclado Android, mover los datos a una carpeta compartida (`/data`) para que la web y el teclado usen la misma fuente.
- `TODO(nayami)`: cambiar `base` de Vite al mover la web a nayami.dev.

## Criterios de aceptación (resumen)
- [ ] 200 o más kaomojis en 16 categorías, cada una con 10 o más, sin duplicados.
- [ ] Copiar funciona en móvil (Android e iPhone) y en escritorio, con aviso accesible y plan B.
- [ ] La búsqueda sin tildes funciona y se combina con el filtro.
- [ ] Los textos de la cabecera y el pie son los de esta spec.
- [ ] Se ve bien de 320 a 1920 px. Los kaomojis se ven completos en iPhone (lo prueba ella).
- [ ] Lint, typecheck, tests y build en verde.
- [ ] Desplegada en GitHub Pages con su permiso, con URL pública verificada.
- [ ] README del repo: qué es, capturas o GIF si da tiempo, cómo ejecutarlo, stack, privacidad y cómo proponer kaomojis.
- [ ] Nota de Obsidian escrita en `notas/`.

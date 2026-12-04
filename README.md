# Kaomojis · nayami.dev

> **Kaomojis para todo el mundo: gratis, open source y sin recoger ni un dato.**

Una web con más de 200 kaomojis organizados en 16 categorías. Buscas, haces clic y se copian. ʕ•ᴥ•ʔ

**Web:** https://s-minaya.github.io/kaomoji/

![Vista previa de la web de kaomojis](public/og-image.png)

## Qué es
Es la primera fase de un proyecto de [nayami.dev](https://www.instagram.com/nayami.dev/): un **teclado de kaomojis para el móvil**. Antes del teclado está esta web, que ya se puede usar:

- **239 kaomojis** en 16 categorías, de Alegría a Programación.
- **Buscador** que no distingue tildes ni mayúsculas: "corazon" encuentra "corazón".
- **Filtro por categoría** que se combina con la búsqueda.
- **Copiar con un clic**, con aviso accesible y un plan B si el navegador no deja copiar.
- Pensada para el **móvil** primero y usable con **teclado** y **lector de pantalla**.

## Stack
| Pieza | Para qué |
|---|---|
| [Vite](https://vite.dev/) + React + TypeScript | La web y el tipado de los datos. |
| SASS con BEM | Estilos con tokens de marca (paleta Noche CRT). |
| `@fontsource` | Pixelify Sans e Inter alojadas en el propio proyecto. |
| Vitest + Testing Library | Tests de la lógica y de la interfaz. |
| ESLint + Prettier | Calidad y formato. |
| GitHub Actions + GitHub Pages | Despliegue automático al hacer push a `main`. |

No hay router, gestor de estado ni librerías de componentes o iconos: no hacen falta.

## Cómo ejecutarlo
Necesitas Node 22.

```bash
npm install
npm run dev        # entorno local en http://localhost:5173/kaomoji/
npm run build      # build de producción en dist/
npm run preview    # previsualizar el build
npm run lint       # ESLint
npm run typecheck  # comprobación de tipos
npm run test       # tests con Vitest
```

## Estructura
```
src/
├─ components/   # un componente por carpeta, con su .tsx y su .scss
├─ data/         # categorías, kaomojis (un archivo por categoría) y enlaces
├─ hooks/        # useCopyToClipboard
├─ styles/       # tokens, breakpoints, mixins y estilos globales
├─ types/        # interfaces de los datos
└─ utils/        # normalizeText y filterKaomojis
```

## Privacidad
- **Sin cookies, sin analítica y sin peticiones a terceros.**
- Las fuentes se sirven desde la propia web, no desde Google Fonts.
- Copiar usa la API del portapapeles del navegador: el kaomoji va de la web a tu portapapeles y a ningún sitio más.

## Cómo proponer kaomojis
¿Falta alguno? Tienes dos caminos:

1. **Abre un issue** en [GitHub](https://github.com/s-minaya/kaomoji/issues) con el kaomoji, la categoría y unas palabras para encontrarlo.
2. **Haz una pull request:** añádelo al final del archivo de su categoría en `src/data/kaomojis/` (por ejemplo `cat.ts`), con el siguiente `id` libre:

```ts
{
  id: 'cat-17',
  text: '(=^･ｪ･^=)',
  categoryId: 'cat',
  description: 'gato curioso',      // lo lee el lector de pantalla
  keywords: ['gato', 'curioso', 'michi'],  // en español, para el buscador
},
```

Los tests comprueban que no haya kaomojis ni `id` repetidos y que cada categoría exista. Ejecuta `npm run test` antes de enviarla.

## Roadmap
| Fase | Qué | Estado |
|---|---|---|
| 001 | Web de kaomojis en GitHub Pages | ✅ Lista |
| 002 | Añadir los kaomojis que propone la comunidad | Después del lanzamiento |
| 003 | **Teclado Android** (Kotlin, `InputMethodService`) que reutiliza los datos de la web | Enero de 2027 |
| 004 | **Teclado iPhone** (extensión de teclado) | Por planificar |
| 005 | Mover la web a nayami.dev | Por planificar |

El teclado será igual que la web: **gratis, open source y sin recoger ni un dato.** Si algún día necesita un permiso, se explicará por qué.

## Licencia
[MIT](LICENSE): puedes usar, copiar y modificar el código libremente, siempre que mantengas el aviso de copyright.

---
Hecho por **nayami.dev** · [Instagram](https://www.instagram.com/nayami.dev/) · [TikTok](https://www.tiktok.com/@nayami.dev) · [YouTube](https://www.youtube.com/@nayamidev) · [X](https://x.com/nayamidev)

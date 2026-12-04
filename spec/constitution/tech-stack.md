# kaomoji: tech stack y convenciones

Estilo de código general: `../../../../estilo-de-codigo.md` (manda sobre este documento si hay dudas de estilo).

## Stack (fase 001: web)
| Pieza | Elección | Por qué |
|---|---|---|
| Bundler | **Vite** (plantilla `react-ts`) | Es lo que usa en el portfolio y en Ask Sofi. Rápido y sin configuración compleja. |
| UI | **React + TypeScript** | Su stack habitual. El tipado evita errores en los datos (por ejemplo, una categoría mal escrita). |
| Estilos | **SASS (`sass`) + BEM** | Su convención en el portfolio. Sin Tailwind ni librerías de utilidades. |
| Fuentes | **`@fontsource/pixelify-sans` y `@fontsource/inter`** | Alojadas en el propio proyecto: así no hay peticiones a Google y se cumple la promesa de privacidad. |
| Tests | **Vitest + Testing Library (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`) + `jsdom`** | Integración natural con Vite. Pocos tests, pero en la lógica importante. |
| Calidad | **ESLint** (config de la plantilla de Vite con `typescript-eslint`) + **Prettier** | Lint y formato consistentes. |
| Despliegue | **GitHub Pages con GitHub Actions** (`actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) | Gratis, con HTTPS (lo necesita la API del portapapeles) y despliegue automático al hacer push a `main`. Es más limpio que subir la carpeta `dist` a mano. |

**Versiones:** las estables actuales en el momento de instalar. Compruébalas con npm, no de memoria. Node local: v22.17.1.

**Dependencias permitidas:** solo las de esta tabla. No hacen falta router, gestor de estado, librería de componentes ni librería de iconos.

## Estructura
El repositorio git es `Proyectos/kaomoji/`. La web vive en la raíz del repo. Cuando llegue el teclado Android se reorganizará (ver `TODO` en la spec).

```
kaomoji/
├─ .github/workflows/deploy.yml
├─ notas/                     # nota de Obsidian (en .gitignore)
├─ public/                    # favicon, imagen og
├─ spec/
├─ src/
│  ├─ components/
│  │  ├─ App/                 # App.tsx + App.scss
│  │  ├─ Header/
│  │  ├─ SearchBar/
│  │  ├─ CategoryFilter/
│  │  ├─ KaomojiGrid/
│  │  ├─ KaomojiCard/
│  │  ├─ CopyToast/
│  │  └─ Footer/
│  ├─ data/
│  │  ├─ categories.ts
│  │  └─ kaomojis.ts
│  ├─ hooks/
│  │  └─ useCopyToClipboard.ts
│  ├─ styles/
│  │  ├─ _tokens.scss         # paleta, tipografía, espaciado
│  │  ├─ _breakpoints.scss
│  │  └─ global.scss
│  ├─ types/
│  │  └─ kaomoji.ts
│  ├─ utils/
│  │  ├─ normalizeText.ts
│  │  └─ filterKaomojis.ts
│  └─ main.tsx
└─ README.md
```
Es orientativa: se puede ajustar en `001-plan.md` explicando por qué.

## Tokens de marca (Noche CRT)
| Token | Valor |
|---|---|
| `$color-background` | `#0B0D1A` |
| `$color-surface` | `#171B30` |
| `$color-pink` | `#FF5FA2` |
| `$color-cyan` | `#3EE6E6` |
| `$color-yellow` | `#FFD84D` |
| `$color-text` | `#F4F1FF` |
| `$color-text-muted` | `#A9A5C4` |
| Títulos | Pixelify Sans |
| Texto | Inter |
| Kaomojis | Pila de fuentes del sistema con buena cobertura Unicode (por ejemplo `"Segoe UI Symbol", "Noto Sans", "Apple Color Emoji", system-ui, sans-serif`). **OJO:** Inter y Pixelify no tienen glifos como ʕ ᴥ ┻ y hay que comprobar que se ven en móvil. |

Kit de marca visual: https://claude.ai/artifact/77Hcw4RSv77jSxaEzNMbV7

## Despliegue
- Repo en GitHub: `s-minaya/kaomoji` (confirmar el nombre con ella). URL resultante: `https://s-minaya.github.io/kaomoji/`.
- `vite.config.ts` con `base: '/kaomoji/'`. **OJO:** cuando se mueva a nayami.dev, la base cambia.
- **Requisito previo:** `gh` está instalado (2.102.0) pero **sin sesión iniciada**. Ella tiene que ejecutar `gh auth login` en su terminal. En Claude Code puede escribir `! gh auth login` en el chat. También vale usar git con sus credenciales: con ellas despliega su portfolio.
- En GitHub hay que activar Settings → Pages → Source: **GitHub Actions**.

## Commits
Convencionales y en inglés (`feat:`, `fix:`, `docs:`, `chore:`, `test:`, `style:`, `refactor:`). Pequeños y con sentido. Solo con su permiso.

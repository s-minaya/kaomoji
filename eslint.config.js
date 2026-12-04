// ═══════════════════════════════════════════════════════════════
// ESLINT
// ═══════════════════════════════════════════════════════════════

// POR QUÉ: es la configuración que traía la plantilla de Vite antes
// de cambiar a oxlint. tech-stack.md pide ESLint con typescript-eslint.
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist', 'notas']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    rules: {
      // POR QUÉ: un console.log olvidado no debe llegar a producción.
      'no-console': 'error',
    },
  },
]);

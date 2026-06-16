import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // Universal Exclusions
  globalIgnores([
    '**/dist/**',
    '**/build/**',
    '**/src/generated/**', // Keeps generated Prisma types out of lint checking
  ]),

  // Global Baseline Rules for ALL TypeScript/JavaScript packages
  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended, // Flat config arrays must be spread cleanly
    ],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },

  // Node/Backend Specific Rules (Targeting apps/api and database contexts)
  {
    files: ['apps/api/**/*.{ts,js}', 'libs/shared-utils/**/*.{ts,js}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },

  // Browser/React Specific Rules (Targeting your apps/web codebase)
  {
    files: ['apps/web/src/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    // Safely assign recommended rulesets natively under flat specifications
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
]);

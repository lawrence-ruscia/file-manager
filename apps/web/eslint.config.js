import { defineConfig } from 'eslint/config';
import rootConfig from '../../eslint.config.js'; // Look upward to the workspace root

export default defineConfig([
  ...rootConfig,

  // Package-specific overrides (If your frontend team wants a unique rule)
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      // Example local override:
      'no-console': 'warn',
    },
  },
]);

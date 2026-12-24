const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const importPathPlugin = require('eslint-plugin-no-relative-import-paths');

module.exports = defineConfig([
  globalIgnores(['node_modules/*', '.expo/*', 'dist/*', 'coverage/*']),
  expoConfig,
  {
    settings: {
      react: {
        version: '19.3.0',
      },
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      '@typescript-eslint': tsPlugin,
      'no-relative-import-paths': importPathPlugin,
    },
    rules: {
      // Disable ESLint's default rule for TypeScript.
      'no-unused-vars': 'off',

      // Detect unused variables, functions and parameters.
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',

          args: 'all',
          argsIgnorePattern: '^_',

          caughtErrors: 'all',
          caughtErrorsIgnorePattern: '^_',

          ignoreRestSiblings: true,
        },
      ],

      'no-relative-import-paths/no-relative-import-paths': [
        'warn',
        { allowSameFolder: true, rootDir: 'src', prefix: '@' },
      ],
    },
  },
]);

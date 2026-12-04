import globals from 'globals';
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import stylisticJs from '@stylistic/eslint-plugin';

export default defineConfig([
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
      ecmaVersion: 'latest',
    },
    extends: ['js/recommended'],
    plugins: {
      js,
      '@stylistic/js': stylisticJs,
    },
    rules: {
      '@stylistic/js/indent': ['error', 2],
      '@stylistic/js/linebreak-style': ['error', 'unix'],
      '@stylistic/js/quotes': ['error', 'single'],
      '@stylistic/js/semi': ['error', 'never'],
    },
    // ignores: ['dist/**'],
  },
  {
    ignores: ['dist/**'],
  },
]);

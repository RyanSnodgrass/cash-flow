import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores(['dist']),

  {
    linterOptions: {
      // Fail on stale `eslint-disable` comments so suppressions can't linger.
      reportUnusedDisableDirectives: 'error',
    },
  },

  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Base JS rules first, then TS configs (which turn off JS rules TS handles).
      js.configs.recommended,
      // strictTypeChecked is a superset of recommended + recommendedTypeChecked + strict.
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      // Framework plugins last.
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      stylistic.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
      parserOptions: {
        // Full type information via the TS project service (follows the
        // tsconfig.json references to tsconfig.app.json / tsconfig.node.json).
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // No `any`, explicit or leaked in from untyped values.
      '@typescript-eslint/no-explicit-any': [
        'error',
        { fixToUnknown: true, ignoreRestArgs: false },
      ],
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/no-unsafe-function-type': 'error',
      '@typescript-eslint/no-unsafe-declaration-merging': 'error',
      '@stylistic/jsx-one-expression-per-line': ["error", { "allow": "single-line" }],
    },
  },

  {
    // Plain JS files (e.g. this config) have no type info: lint them without
    // type-aware rules so the typed parser doesn't error on them.
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended, tseslint.configs.disableTypeChecked],
    languageOptions: {
      globals: globals.node,
    },
  },
])

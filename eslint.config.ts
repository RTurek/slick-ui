import js from '@eslint/js';
import react from '@eslint-react/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import { createNodeResolver, flatConfigs as importX } from 'eslint-plugin-import-x';
import jest from 'eslint-plugin-jest';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import ts from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist', 'coverage', 'static-storybook', 'playwright-report', 'test-results']),
  js.configs.recommended,
  ts.configs.recommended,
  react.configs['recommended-typescript'],
  reactHooks.configs.flat.recommended,
  jsxA11y.configs.recommended,
  importX.recommended,
  storybook.configs['flat/recommended'],
  stylistic.configs.customize({
    semi: true,
    commaDangle: 'never',
    braceStyle: '1tbs',
    quoteProps: 'as-needed'
  }),
  {
    settings: {
      'import-x/resolver-next': [createNodeResolver({ extensions: ['.ts', '.tsx', '.mts', '.js', '.json'] })]
    },
    rules: {
      '@stylistic/arrow-parens': 'off',
      '@stylistic/indent-binary-ops': 'off',
      '@stylistic/jsx-one-expression-per-line': 'off',
      '@stylistic/jsx-tag-spacing': 'off',
      '@stylistic/list-style': 'off',
      '@stylistic/operator-linebreak': 'off',
      '@typescript-eslint/no-empty-object-type': ['error', { allowInterfaces: 'with-single-extends' }],
      '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'import-x/extensions': ['error', 'ignorePackages', { ts: 'never', tsx: 'never' }],
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true, optionalDependencies: false, peerDependencies: false }],
      'import-x/no-named-as-default': 'off',
      'import-x/no-named-as-default-member': 'off',
      'storybook/prefer-pascal-case': 'off'
    }
  },
  {
    // CommonJS, because GitHub Actions and Jest load these with require()
    files: ['.github/**/*.js', '.storybook/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { __dirname: 'readonly' }
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      // check-builds.js imports the package itself, which can't be found until it's built
      'import-x/no-unresolved': ['error', { ignore: ['^@rturek/slick-ui$'] }]
    }
  },
  {
    files: ['src/**/*.test.tsx', '.github/**/*.test.js'],
    ...jest.configs['flat/recommended']
  }
);

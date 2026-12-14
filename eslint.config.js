import js from '@eslint/js';
import globals from 'globals';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/dist/**', '**/coverage/**', '**/.vercel/**', '.figma/**', '**/generated/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat['recommended-latest'], jsxA11y.flatConfigs.recommended],
    languageOptions: { globals: globals.browser },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Our form controls render a native control: a label wrapping one is associated.
      'jsx-a11y/label-has-associated-control': [
        'error',
        {
          controlComponents: [
            'Checkbox',
            'Radio',
            'Toggle',
            'Input',
            'Textarea',
            'FloatingInput',
            'DigitInput',
          ],
          depth: 3,
        },
      ],
      // Design tokens only: a raw colour in a component is a bug.
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='style'] Literal[value=/#[0-9a-fA-F]{3,8}\\b|rgba?\\(/]",
          message: 'Use a design token instead of a raw colour.',
        },
      ],
    },
  },
  {
    // Explorer chrome is intentionally token-free; stories may use fixture colours.
    files: ['apps/explorer/**', '**/*.stories.tsx'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    files: ['tools/**/*.mjs', '**/scripts/**/*.mjs', '**/*.config.{js,ts}', 'apps/explorer/plugins/**'],
    languageOptions: { globals: globals.node },
  },
);

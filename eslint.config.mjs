import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist/**', 'outputs/**', 'work/**', 'playwright-report/**', 'test-results/**'] },
  ...tseslint.configs.recommended,
];

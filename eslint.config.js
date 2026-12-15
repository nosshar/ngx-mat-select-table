module.exports = [{
  files: ['src/**/*.ts'],
  languageOptions: {parser: require('@typescript-eslint/parser')},
  plugins: {'@angular-eslint': require('@angular-eslint/eslint-plugin')},
  rules: {
    'no-eval': 'error',
    'no-debugger': 'error',
    'no-var': 'error',
    'no-duplicate-imports': 'error',
    '@angular-eslint/no-input-rename': 'error',
    '@angular-eslint/no-empty-lifecycle-method': 'error'
  }
}];

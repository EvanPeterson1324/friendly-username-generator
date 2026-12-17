import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

// The recommended rule sets catch likely bugs. The rules below are the project's
// own style choices, so that every file reads as if one person wrote it.
export default defineConfig(
  // Compiled output is generated, so it is not linted.
  globalIgnores(['build']),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: { '@stylistic': stylistic },
    rules: {
      // Two spaces keep the long word lists compact.
      '@stylistic/indent': ['error', 2],
      // One quote style and no semicolons mean less visual noise.
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never'],
      // Braces are always written out and open on the same line, so adding a
      // line to an `if` can never silently change what it controls.
      '@stylistic/brace-style': ['error', '1tbs'],
      'curly': 'error',
      // A library should not print to its users' consoles.
      'no-console': ['warn', { allow: ['warn', 'error'] }]
    }
  }
)

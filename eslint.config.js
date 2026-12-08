import temelKurallar from '@eslint/js'
import tarayiciDegiskenleri from 'globals'
import reactKancaKurallari from 'eslint-plugin-react-hooks'
import reactYenilemeKurallari from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      temelKurallar.configs.recommended,
      reactKancaKurallari.configs.flat.recommended,
      reactYenilemeKurallari.configs.vite,
    ],
    languageOptions: {
      globals: tarayiciDegiskenleri.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])

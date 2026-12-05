import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import { fileURLToPath } from 'node:url'

const eslintConfig = defineConfig([
    ...nextVitals,
    {
        settings: {
            next: { rootDir: fileURLToPath(new URL('./apps/portfolio/', import.meta.url)) },
        },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        '**/.next/**',
        '**/out/**',
        '**/build/**',
        '**/dist/**',
        '**/next-env.d.ts',
    ]),
])

export default eslintConfig

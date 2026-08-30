import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths"

export default defineConfig({
    test: {
        projects: [
            {
                plugins: [tsconfigPaths()],
                test: {
                    dir: 'src',
                    name: 'unit',
                    include: ['**/*.spec.ts'],
                    exclude: ['**/*.e2e-spec.ts'],
                },
            },
            {
                plugins: [tsconfigPaths()],
                test: {
                    dir: 'src',
                    name: 'e2e',
                    include: ['**/*.e2e-spec.ts'],
                    environment: './prisma/vitest-env-prisma/prisma-test-environment.ts',
                },
            },
        ],
    },
})

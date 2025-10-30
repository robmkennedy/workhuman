import { defineConfig, type UserConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    base: '/workhuman/',
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/vitest.setup.ts'
    }
} as UserConfig)

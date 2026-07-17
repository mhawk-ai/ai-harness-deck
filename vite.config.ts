import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base is '/ai-harness-deck/' for GitHub Pages project site, '/' for local dev
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ai-harness-deck/' : '/',
  plugins: [react()],
}));

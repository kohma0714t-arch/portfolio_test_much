import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base =
  process.env.VITE_BASE_PATH ??
  (repoName ? `/${repoName}/` : '/');

export default defineConfig({
  plugins: [react()],
  base,
  server: {
    port: 3000,
    open: false,
  },
});

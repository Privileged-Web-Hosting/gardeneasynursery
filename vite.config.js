import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' ensures the static build works on any GitHub Pages
// repository subpath (https://<user>.github.io/<repo>/) as well as custom domains.
export default defineConfig({
  plugins: [react()],
  base: './',
});

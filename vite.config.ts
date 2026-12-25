import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves from /aurea-legacy/; hosts that serve from the domain
  // root set BASE_PATH=/ (see netlify.toml and vercel.json).
  base: process.env.BASE_PATH ?? '/aurea-legacy/',
});

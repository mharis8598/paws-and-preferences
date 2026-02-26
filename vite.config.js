import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Replace 'paws-and-preferences' with your actual repo name
  base: '/paws-and-preferences/',
});

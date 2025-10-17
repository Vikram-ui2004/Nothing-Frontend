import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Ensure proper pathing
  server: {
    historyApiFallback: true, // Fixes 404 on refresh
    proxy: {
      "/api": {
        target: "https://nothing-lrjq.onrender.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});

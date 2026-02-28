import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  plugins: [
    react(),
    // Automatically generates a sitemap.xml in the dist folder on build
    sitemap({
      // Use your actual deployment URL here
      hostname: 'https://stockmensxdinner.netlify.app', 
      dynamicRoutes: [
        '/',
        '/menu',
        '/gallery',
        '/contact'
      ],
      // Tells search engines the site is updated frequently
      changefreq: 'weekly',
      priority: 1.0,
    }),
  ],
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  define: {
    // This allows process.env.API_KEY to work in the browser
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || ''),
  },
});
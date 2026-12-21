import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

import { archivoDeCabeceras, CABECERAS, CSP_EN_META } from './seguridad.ts';

/* Solo en el build: en desarrollo Vite inyecta scripts en línea que la CSP bloquearía. */
function seguridadDelBuild(): Plugin {
  return {
    name: 'raices-seguridad',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP_EN_META }, injectTo: 'head-prepend' },
    ],
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '_headers', source: archivoDeCabeceras() });
    },
  };
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  preview: { headers: { ...CABECERAS } },
  plugins: [
    react(),
    seguridadDelBuild(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Raíces',
        short_name: 'Raíces',
        description: 'Programa de estimulación cognitiva inspirado en los principios de la CST.',
        lang: 'es-CR',
        display: 'standalone',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        icons: [
          { src: 'icons/app-icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/app-icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/app-icon-512.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,jpg,woff2,mp3,ogg}'],
      },
    }),
  ],
});

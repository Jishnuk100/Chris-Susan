import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function resolveSiteOrigin(): string {
  const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process
    ?.env;
  const vercelProd = env?.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  const vercelUrl = env?.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
  const appUrl = env?.APP_URL;
  if (appUrl) return appUrl.replace(/\/$/, '');
  return '';
}

function ogSiteUrlPlugin(): Plugin {
  return {
    name: 'resolve-og-site-url',
    transformIndexHtml(html) {
      const origin = resolveSiteOrigin();
      return html.replace(/__OG_SITE_URL__/g, origin);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), ogSiteUrlPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: false,
    allowedHosts: true,
  },
  preview: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});

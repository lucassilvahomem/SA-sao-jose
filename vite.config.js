import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["carrinho.svg"],
      manifest: {
        name: "Minha Loja",
        short_name: "Minha Loja",
        description: "Loja virtual de produtos",
        theme_color: "#244b78",
        background_color: "#244b78",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/carrinho.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any"
          }
        ]
      }
    })
  ]
});
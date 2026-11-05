import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Trailhead Wildlife Survey",
        short_name: "Trailhead Survey",
        description: "Offline wildlife sighting surveys",
        theme_color: "#1f5c3a",
        background_color: "#ffffff",
        display: "standalone",
        start_url: command === "serve" ? "/" : "/WildlifeSurveyPlatform/",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            },
        ],
      },
    })
  ],
  base: command === "serve" ? "/" : "/WildlifeSurveyPlatform/",
}));

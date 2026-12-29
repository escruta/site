import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://escruta.com",
  adapter: cloudflare(),
  integrations: [react()],
  session: false,
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 3000,
  },
});

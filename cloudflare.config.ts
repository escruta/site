import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "escruta",
    compatibilityDate: "2025-10-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "404-page",
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});

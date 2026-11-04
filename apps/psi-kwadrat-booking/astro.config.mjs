import node from "@astrojs/node";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Server secrets (the Firebase service account) are read from process.env at
// runtime. In development they come from .env; in production from the host.
import process from "node:process";

try {
  process.loadEnvFile(".env");
} catch {
  // no .env file: rely on the real environment
}

// One app: Astro pages (static where possible), React islands for the
// interactive parts, and the API as Astro endpoints under src/pages/api.
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  server: { port: 3002 },
  vite: {
    plugins: [tailwindcss()],
  },
});

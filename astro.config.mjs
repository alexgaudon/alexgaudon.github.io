// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://alexgaudon.github.io",
  server: {
    // dev port, override with PORT. Static build output is unaffected.
    port: Number(process.env.PORT ?? 4321),
  },
  integrations: [],

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: [".dev.amgau.xyz", "gaudon.dev.misery.systems"],
      host: true,
      // fsevents misses file edits made by tooling on this machine, so poll.
      watch: { usePolling: true, interval: 400 },
    },
  },
});

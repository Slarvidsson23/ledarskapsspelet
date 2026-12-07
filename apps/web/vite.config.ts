import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serverar appen under /ledarskapsspelet/. Lokalt: /.
  base: process.env.VITE_BASE ?? "/",
  server: { port: 5173 },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test-setup.ts"],
    testTimeout: 30_000,
  },
});

import { defineConfig } from "vitest/config";

// Utforskningen av alla vägar tar några sekunder.
export default defineConfig({ test: { testTimeout: 300_000, hookTimeout: 300_000 } });

import { defineConfig } from "vitest/config";

// Utforskningen av alla vägar tar några sekunder.
export default defineConfig({ test: { testTimeout: 120_000, hookTimeout: 120_000 } });

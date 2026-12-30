import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: {
    // On a laptop the API runs separately (uv run pywrangler dev).
    proxy: { "/api": "http://127.0.0.1:8787" },
  },
  test: {
    // A pretend browser, so tests can open the page without a real one.
    environment: "jsdom",
    // Lets Testing Library clear the page after each test.
    globals: true,
  },
});

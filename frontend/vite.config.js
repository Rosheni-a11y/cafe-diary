import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    // A pretend browser, so tests can open the page without a real one.
    environment: "jsdom",
    // Lets Testing Library clear the page after each test.
    globals: true,
  },
});

import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
<<<<<<< HEAD
=======
import path from "path";
>>>>>>> origin/feature/memory-card-game

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
<<<<<<< HEAD
    setupFiles: [],
=======
    setupFiles: ["./test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
>>>>>>> origin/feature/memory-card-game
  },
});

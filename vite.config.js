
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  worker: {
    format: "es"
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: "index.html",
        converter: "converter.html"
      }
    }
  }
});

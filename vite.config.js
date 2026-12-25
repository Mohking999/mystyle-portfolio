import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base: the build works at any URL, so renaming the repository or
// adding a custom domain needs no change here.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "three-vendor",
              test: /node_modules[\\/](?:three|@react-three[\\/](?:fiber|drei))[\\/]/,
            },
          ],
        },
      },
    },
  },
});

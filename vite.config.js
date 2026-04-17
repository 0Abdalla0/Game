import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Using the repo name explicitly ensures assets load correctly on GH Pages
  base: "/invitation-repo/",
  build: {
    outDir: "dist",
    // This helps with debugging build issues on Windows
    emptyOutDir: true,
  },
});

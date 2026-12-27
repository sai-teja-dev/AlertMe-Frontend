import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // The same forwarding that vercel.json does in production.
      "/api": {
        target: process.env.BACKEND_URL || "http://localhost:9238",
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});

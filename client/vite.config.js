import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    fs: {
      allow: [projectRoot]
    }
  },
  optimizeDeps: {
    entries: ["src/main.jsx"],
    include: ["@vitejs/plugin-react", "react", "react-dom", "react-router-dom", "framer-motion", "lucide-react"]
  }
});

// vite.config.js (now treated as ESM because of "type":"module")
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});

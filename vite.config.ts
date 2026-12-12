import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/mahligai-wo-catalog/", // <-- Sesuaikan dengan nama repo GitHub persis (diawali & diakhiri /)
});

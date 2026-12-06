import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind CSS v4 (CSS-first): no tailwind.config.js. Tokens live in src/styles/index.css.
export default defineConfig({
  // Path relatif agar aplikasi bisa dilayani dari subfolder (mis. user.github.io/repo/ModernClothes/).
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "dist", sourcemap: false },
});

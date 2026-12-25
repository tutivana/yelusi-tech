import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Substitui '/yelusi-tech-portfolio/' pelo nome exato do teu repositório no GitHub Pages.
// Se usares um domínio personalizado (ex.: yelusitech.com), usa base: "/".
export default defineConfig({
  plugins: [react()],
  base: "/yelusi-tech-portfolio/",
});

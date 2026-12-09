import { defineConfig } from "vite";
import { createHtmlPlugin } from "vite-plugin-html";

export default defineConfig({
  base: "/-x-Portfolio/",
  plugins: [
    createHtmlPlugin({
      minify: true,
    }),
  ],
});

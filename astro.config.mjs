import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://iwwwolf.github.io",
  base: "/tone_and_cut",
  output: "static",
  compressHTML: true,
  trailingSlash: "always",
});

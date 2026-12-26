import { defineConfig } from "astro/config"

// Both are set by the deploy workflow. SITE_URL turns on the canonical link and
// the social preview image; BASE_PATH is the subfolder, such as /portfolio.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || "/",
})

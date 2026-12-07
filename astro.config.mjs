// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://dulabeur.com",

  fonts: [
    {
      provider: fontProviders.local(),
      cssVariable: "--font-display",
      name: "UnifrakturCook",
      options: {
        variants: [
          { weight: "light", style: "normal", src: [""] },
          { weight: "bold", style: "normal", src: [""] },
        ],
      },
    },
  ],
});

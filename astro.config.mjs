// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "cnitro",
      defaultLocale: "root",
      locales: {
        root: { label: "Eng", lang: "en" },
        de: { label: "De", lang: "de" },
        uz: { label: "Öz", lang: "uz" },
      },
      logo: { src: "./src/assets/cnitro.svg", alt: "cnitro logo" },
      favicon: "/favicon.svg",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://codeberg.org/cnitro/cnitro",
        },
      ],
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "C",
          items: [{ autogenerate: { directory: "c" } }],
        },
        {
          label: "C++",
          items: [{ autogenerate: { directory: "cpp" } }],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "reference" } }],
        },
      ],
    }),
  ],
});

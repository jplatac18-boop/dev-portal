import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Monokera Partner Portal",
  tagline: "Portal de integración para canales de venta y aseguradoras",
  favicon: "img/favicon.ico",
  future: { v4: true },
  url: "https://portal.monokera.example",
  baseUrl: "/",
  organizationName: "monokera",
  projectName: "partner-portal-docs",
  onBrokenLinks: "warn",
  i18n: { defaultLocale: "es", locales: ["es"] },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
        },
        blog: false,
        pages: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Monokera",
      logo: {
        alt: "Monokera Logo",
        src: "img/logo.svg",
      },
      items: [
        {
          href: "https://api.monokera.example/reference",
          label: "Referencia de API",
          position: "right",
        },
      ],
    },
    footer: {
      style: "light",
      links: [],
      copyright: `Monokera ${new Date().getFullYear()}`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

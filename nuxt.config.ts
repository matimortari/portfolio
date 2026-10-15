import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  modules: ["@nuxt/fonts", "@nuxt/icon", "@nuxtjs/i18n", "@nuxtjs/seo", "@vueuse/motion/nuxt"],
  runtimeConfig: {
    public: {
      baseURL: process.env.NUXT_PUBLIC_BASE_URL,
    },
  },
  devServer: { host: "0.0.0.0" },
  nitro: {
    devStorage: { data: { driver: "memory" } },
  },
  vite: {
    server: {
      allowedHosts: [new URL(process.env.NUXT_PUBLIC_BASE_URL!).hostname],
      ws: {
        protocol: "wss",
        host: new URL(process.env.NUXT_PUBLIC_BASE_URL!).hostname,
        port: Number(new URL(process.env.NUXT_PUBLIC_BASE_URL!).port),
      },
    },
    plugins: [tailwindcss() as any],
  },
  fonts: {
    processCSSVariables: true,
    families: [
      { name: "Inter", provider: "google", weights: ["300 800"] },
      { name: "Merriweather Sans", provider: "google", weights: ["700"] },
      { name: "JetBrains Mono", provider: "google", weights: ["400"] },
    ],
  },
  css: ["~/assets/styles.css"],
  i18n: {
    restructureDir: "app/utils",
    baseUrl: process.env.NUXT_PUBLIC_BASE_URL,
    locales: [
      { code: "en-US", language: "en-US", file: "en-US.json" },
      { code: "pt-BR", language: "pt-BR", file: "pt-BR.json" },
    ],
    defaultLocale: "en-US",
    strategy: "prefix_except_default",
    customRoutes: "config",
    pages: { "cv/[lang]": false },
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "nuxt-lang",
      alwaysRedirect: false,
      redirectOn: "root",
      fallbackLocale: "en-US",
    },
  },
  icon: { mode: "svg", clientBundle: { scan: true } },
  ogImage: { enabled: false },
  site: { url: process.env.NUXT_PUBLIC_BASE_URL, name: "Matheus Mortari" },
  sitemap: {
    sitemaps: false,
    autoI18n: false,
    urls: [
      {
        loc: "/",
        alternatives: [
          { hreflang: "x-default", href: "/" },
          { hreflang: "en-US", href: "/" },
          { hreflang: "pt-BR", href: "/pt-BR" },
        ],
      },
      {
        loc: "/pt-BR",
        alternatives: [
          { hreflang: "x-default", href: "/" },
          { hreflang: "en-US", href: "/" },
          { hreflang: "pt-BR", href: "/pt-BR" },
        ],
      },
      "/cv/en",
      "/cv/pt",
      "/photos",
    ],
  },
})

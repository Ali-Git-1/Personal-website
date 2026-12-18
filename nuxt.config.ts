export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss"],

  app: {
    baseURL: "/Personal-website/",
    buildAssetsDir: "assets",

    head: {
      htmlAttrs: {
        lang: "fa",
        dir: "rtl",
      },

      title: "Ali Arabpour | Full-Stack Web Developer",

      meta: [
        {
          name: "description",
          content:
            "Ali Arabpour - Full-Stack Web Developer specializing in modern web applications using React, Vue.js, TypeScript, Node.js and more.",
        },
        {
          name: "author",
          content: "Ali Arabpour",
        },
        {
          name: "robots",
          content: "index, follow",
        },
      ],

      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/Personal-website/favicon.ico",
        },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        "/",
        "/fa/",
        "/en/",
        "/fa/projects/monox",
        "/en/projects/monox",
        "/fa/projects/personal-portfolio",
        "/en/projects/personal-portfolio",
        "/fa/projects/article-website",
        "/en/projects/article-website",
      ],
    },
  },
});

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss"],

  app: {
    baseURL: "/",

    head: {
      htmlAttrs: {
        lang: "fa",
        dir: "rtl",
      },

      script: [
        {
          innerHTML:
            'var t="light";try{if(localStorage.getItem("theme")==="dark")t="dark"}catch(e){}document.documentElement.dataset.theme=t',
        },
      ],

      title: "علی عرب‌پور | توسعه‌دهنده فول‌استک وب",

      meta: [
        {
          name: "description",
          content:
            "علی عرب‌پور، توسعه‌دهنده فول‌استک وب؛ فعال در زمینه طراحی و توسعه وب‌سایت‌ها و اپلیکیشن‌های مدرن با Vue.js، React، TypeScript، Node.js و فناوری‌های روز.",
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
          href: "/favicon.ico",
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

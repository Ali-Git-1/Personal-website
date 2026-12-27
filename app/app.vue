<template>
  <div>
    <div
      :class="[
        isLightTheme
          ? 'min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-cyan-200 selection:text-slate-900 transition-all duration-500 ease-in-out'
          : 'min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-900 transition-all duration-500 ease-in-out',
        isSwitching ? 'scale-[0.98] blur-[2px]' : 'scale-100 blur-0',
      ]"
    >
      <header class="sticky top-5 z-50 mx-auto w-[92%] max-w-7xl">
        <div
          class="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between gap-4 rounded-2xl border border-cyan-400/20 bg-slate-950/80 px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.25),0_0_20px_rgba(6,182,212,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/35"
        >
          <a
            href="#about"
            dir="ltr"
            class="group text-xl font-black tracking-tight transition-all duration-300 hover:scale-105"
            @click.prevent="goTo('about')"
          >
            <span
              class="whitespace-nowrap font-['Allura'] text-[19px] sm:text-4xl font-normal tracking-normal bg-gradient-to-r from-emerald-300 via-cyan-300 to-emerald-400 bg-clip-text text-transparent transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]"
            >
              Ali Arabpour
            </span>
          </a>

          <nav ref="navRef" class="relative flex items-center gap-0.5 lg:gap-1">
            <span
              class="pointer-events-none absolute left-0 top-1/2 z-0 h-[calc(100%-8px)] rounded-xl border border-cyan-300/30 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 shadow-[0_0_18px_rgba(6,182,212,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :style="{
                width: `${pill.w}px`,
                transform: `translate(${pill.x}px, -50%)`,
                opacity: pill.show ? 1 : 0,
              }"
            ></span>
            <a
              v-for="link in links"
              :key="link.id"
              :data-id="link.id"
              :href="'#' + link.id"
              :class="[
                'flex shrink-0 items-center justify-center gap-0 rounded-lg px-2 py-2 text-[10px] font-medium transition-all duration-300 sm:gap-2 sm:rounded-xl sm:px-3.5 sm:py-2.5 sm:text-sm',
                activeId === link.id
                  ? link.active +
                    ' ring-1 ring-cyan-400/30 shadow-[0_0_15px_rgba(6,182,212,0.12)]'
                  : 'text-slate-400 hover:bg-cyan-400/5 hover:text-cyan-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.08)]',
              ]"
              @click.prevent="goTo(link.id)"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="link.icon" />
              </svg>
              <span class="hidden sm:inline">
                {{ t("nav." + link.id) }}
              </span>
            </a>
          </nav>

          <div class="flex items-center gap-2">
            <div
              class="relative flex items-center rounded-full border border-cyan-400/20 bg-slate-950/80 p-1 shadow-[0_0_15px_rgba(6,182,212,0.08)]"
              dir="ltr"
            >
              <span
                class="pointer-events-none absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                :class="lang === 'fa' ? 'left-1' : 'left-1/2'"
              ></span>

              <button
                v-for="l in ['fa', 'en']"
                :key="l"
                type="button"
                class="relative z-10 w-8 sm:w-10 rounded-full py-1 text-[11px] sm:py-1.5 sm:text-xs font-black uppercase transition-colors duration-300"
                :class="
                  lang === l
                    ? 'text-slate-950'
                    : 'text-slate-400 hover:text-cyan-300'
                "
                :disabled="isSwitching"
                @click="switchLanguage(l)"
              >
                {{ l }}
              </button>
            </div>
            <button
              type="button"
              @click="toggleTheme"
              :aria-label="
                isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'
              "
              class="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/20 bg-slate-950/80 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.08)] transition-all duration-300 hover:scale-110 hover:border-cyan-400/50"
            >
              <Transition name="theme-icon" mode="out-in">
                <svg
                  v-if="!isLightTheme"
                  :disabled="isSwitching"
                  key="moon"
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                </svg>

                <svg
                  v-else
                  key="sun"
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                  />
                </svg>
              </Transition>
            </button>
          </div>
        </div>
      </header>

      <template v-if="route.params.id === undefined">
        <HeroSection />
        <SkillsSection />
      </template>

      <NuxtPage />

      <FooterSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import SkillsSection from "./components/SkillsSection.vue";
import HeroSection from "./components/HeroSection.vue";
import FooterSection from "./components/FooterSection.vue";
import { messages, type Lang, type Translate } from "~/i18n/messages";
import { projects } from "~/data/projects";

const route = useRoute();
const router = useRouter();

const lang = ref<Lang>(route.params.lang === "fa" ? "fa" : "en");
const isLightTheme = ref(false);

const toggleTheme = async () => {
  if (isSwitching.value) return;

  isSwitching.value = true;

  await new Promise((resolve) => setTimeout(resolve, 800));

  isLightTheme.value = !isLightTheme.value;

  const theme = isLightTheme.value ? "light" : "dark";

  document.documentElement.dataset.theme = theme;
  localStorage.setItem("site-theme", theme);

  await new Promise((resolve) => setTimeout(resolve, 750));

  isSwitching.value = false;
};
const isSwitching = ref(false);

watch(
  () => route.params.lang,
  (value) => {
    if (value === "fa" || value === "en") {
      lang.value = value;
    }
  },
);

const t: Translate = (key: string): string => {
  const value = key
    .split(".")
    .reduce<unknown>(
      (o, k) => (o as Record<string, unknown> | undefined)?.[k],
      messages[lang.value],
    );
  return typeof value === "string" ? value : key;
};

provide("lang", lang);
provide("t", t);

const switchLanguage = async (nextLang: string) => {
  if (nextLang !== "fa" && nextLang !== "en") return;
  if (nextLang === lang.value || isSwitching.value) return;

  const savedScrollY = window.scrollY;

  isSwitching.value = true;

  await new Promise((resolve) => setTimeout(resolve, 850));

  await router.push({
    path: route.fullPath.replace(/^\/(fa|en)(?=\/|$)/, `/${nextLang}`),
  });

  await nextTick();

  requestAnimationFrame(() => {
    window.scrollTo({
      top: savedScrollY,
      left: 0,
      behavior: "instant",
    });

    requestAnimationFrame(() => {
      updatePill();
      window.scrollTo({
        top: savedScrollY,
        left: 0,
        behavior: "instant",
      });
    });
  });

  await new Promise((resolve) => setTimeout(resolve, 550));

  isSwitching.value = false;

  await new Promise((resolve) => setTimeout(resolve, 550));
  await nextTick();

  window.scrollTo({
    top: savedScrollY,
    left: 0,
    behavior: "instant",
  });

  updatePill();
};

const menuOpen = ref(false);
const activeId = ref("about");
const navRef = ref<HTMLElement | null>(null);

const pill = reactive({ x: 0, w: 0, show: false });

const updatePill = () => {
  const nav = navRef.value;
  const el = nav?.querySelector<HTMLElement>(`[data-id="${activeId.value}"]`);

  if (!nav || !el) return;

  const navRect = nav.getBoundingClientRect();
  const elRect = el.getBoundingClientRect();

  pill.x = elRect.left - navRect.left;
  pill.w = elRect.width;
  pill.show = true;
};

watch([activeId, lang], async () => {
  await nextTick();

  requestAnimationFrame(() => {
    requestAnimationFrame(updatePill);
  });
});

const links = [
  {
    id: "about",
    fa: "درباره من",
    en: "About",
    active: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/30",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21a8 8 0 0 1 16 0",
  },
  {
    id: "skills",
    fa: "مهارت‌ها",
    en: "Skills",
    active: "bg-cyan-400/15 text-cyan-200 ring-cyan-300/30",
    icon: "M9 3v2 M15 3v2 M9 19v2 M15 19v2 M3 9h2 M3 15h2 M19 9h2 M19 15h2 M7 7h10v10H7z",
  },

  {
    id: "projects",
    fa: "نمونه‌کارها",
    en: "Portfolio",
    active: "bg-cyan-400/15 text-cyan-200 ring-cyan-300/30",
    icon: "M3 7h18v12H3z M9 7V5h6v2",
  },
  {
    id: "contact",
    fa: "تماس با من",
    en: "Contact",
    active: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/30",
    icon: "M22 2 11 13 M22 2l-7 20-4-9-9-4 20-7Z",
  },
];

let rafId: number | undefined;

let locked = false;
const ease = (x: number): number =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const goTo = async (id: string) => {
  menuOpen.value = false;

  if (rafId !== undefined) {
    cancelAnimationFrame(rafId);
    rafId = undefined;
  }

  await nextTick();

  const el = document.getElementById(id);
  if (!el) return;

  activeId.value = id;
  locked = true;

  const startY = window.scrollY;
  const isMobile = window.innerWidth < 1024;
  const offset = isMobile ? 90 : 110;

  const targetY = Math.max(0, startY + el.getBoundingClientRect().top - offset);

  const distance = targetY - startY;
  const duration = Math.min(1400, Math.max(700, Math.abs(distance) * 0.65));
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
      locked = false;
      rafId = undefined;
    }
  };

  rafId = requestAnimationFrame(step);
};

let observer: IntersectionObserver | undefined;
onMounted(() => {
  observer = new IntersectionObserver(
    () => {
      if (locked) return;

      const center = window.innerHeight / 2;

      const currentSection = links
        .map((link) => document.getElementById(link.id))
        .filter((el): el is HTMLElement => el !== null)
        .map((el) => {
          const rect = el.getBoundingClientRect();

          const distance =
            center < rect.top
              ? rect.top - center
              : center > rect.bottom
                ? center - rect.bottom
                : 0;

          return { id: el.id, distance };
        })
        .sort((a, b) => a.distance - b.distance)[0];

      if (currentSection) {
        activeId.value = currentSection.id;
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  links.forEach((l) => {
    const el = document.getElementById(l.id);
    if (el) observer?.observe(el);
  });
  nextTick(updatePill);
  window.addEventListener("resize", updatePill);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener("resize", updatePill);
});

const currentProject = computed(() =>
  projects.find((p) => p.id === route.params.id),
);

const pageTitle = computed(() => {
  if (currentProject.value) {
    return lang.value === "fa"
      ? `${currentProject.value.fa.title} | علی عربپور`
      : `${currentProject.value.en.title} | Ali Arabpour`;
  }

  return lang.value === "fa"
    ? "علی عربپور | توسعه‌دهنده فول‌استک وب"
    : "Ali Arabpour | Full-Stack Web Developer";
});

const pageDescription = computed(() => {
  if (currentProject.value) {
    return currentProject.value[lang.value].description;
  }

  return lang.value === "fa"
    ? "علی عربپور، توسعه‌دهنده فول‌استک وب؛ متخصص طراحی و توسعه وب‌سایت‌ها و اپلیکیشن‌های مدرن با Vue.js، React، TypeScript و Node.js."
    : "Ali Arabpour, Full-Stack Web Developer specializing in modern web applications using Vue.js, React, TypeScript and Node.js.";
});

const siteOrigin = "https://aliarabpour.ir";
const basePath = useRuntimeConfig().app.baseURL.replace(/\/$/, "");

const canonicalUrl = computed(() => `${siteOrigin}${basePath}${route.path}`);

const alternateUrls = computed(() => {
  const faPath = route.path.replace(/^\/(fa|en)(?=\/|$)/, "/fa");
  const enPath = route.path.replace(/^\/(fa|en)(?=\/|$)/, "/en");

  return [
    {
      rel: "alternate" as const,
      hreflang: "fa",
      href: `${siteOrigin}${basePath}${faPath}`,
    },
    {
      rel: "alternate" as const,
      hreflang: "en",
      href: `${siteOrigin}${basePath}${enPath}`,
    },
    {
      rel: "alternate" as const,
      hreflang: "x-default",
      href: `${siteOrigin}${basePath}${enPath}`,
    },
  ];
});

useHead({
  title: pageTitle,
  meta: [
    {
      name: "description",
      content: pageDescription,
    },
    {
      property: "og:title",
      content: pageTitle,
    },
    {
      property: "og:description",
      content: pageDescription,
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:locale",
      content: computed(() => (lang.value === "fa" ? "fa_IR" : "en_US")),
    },
  ],
  link: computed(() => [
    {
      rel: "canonical",
      href: canonicalUrl.value,
    },
    ...alternateUrls.value,
  ]),
  htmlAttrs: {
    lang: computed(() => lang.value),
    dir: computed(() => (lang.value === "fa" ? "rtl" : "ltr")),
  },
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "علی عربپور",
        alternateName: ["Ali Arabpour", "علی عرب پور"],
        url: "https://aliarabpour.ir/",
        jobTitle: "توسعه‌دهنده فول‌استک وب",
        description:
          "علی عربپور، توسعه‌دهنده فول‌استک وب و فعال در زمینه طراحی و توسعه وب‌سایت‌ها و اپلیکیشن‌های مدرن.",
        sameAs: [
          "https://github.com/Ali-Git-1",
          "https://www.linkedin.com/in/ali-arabpour-b6b10343b/",
        ],
      }),
    },
  ],
});

const particleCanvas = ref<HTMLCanvasElement | null>(null);

let animId: number | null = null;
let handleResize: (() => void) | null = null;
let handleMouseMove: ((e: MouseEvent) => void) | null = null;

onMounted(() => {
  const savedTheme = localStorage.getItem("site-theme");

  isLightTheme.value = savedTheme === "light";

  document.documentElement.dataset.theme = isLightTheme.value
    ? "light"
    : "dark";
  const canvas = particleCanvas.value;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const parent = canvas.parentElement!;
  let w = (canvas.width = parent.offsetWidth);
  let h = (canvas.height = parent.offsetHeight);

  handleResize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    w = canvas.width = parent.offsetWidth;
    h = canvas.height = parent.offsetHeight;
  };
  window.addEventListener("resize", handleResize);

  const mouse: { x: number | null; y: number | null; radius: number } = {
    x: null,
    y: null,
    radius: 120,
  };

  handleMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  };
  window.addEventListener("mousemove", handleMouseMove);

  const count = Math.min(Math.floor((w * h) / 12000), 50);
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.8,
    vy: (Math.random() - 0.5) * 0.8,
    size: Math.random() * 2 + 1,
    color: Math.random() > 0.5 ? "#10b981" : "#06b6d4",
  }));

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        if (!p2) continue;
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(16, 185, 129, ${0.2 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < mouse.radius) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.4 * (1 - mDist / mouse.radius)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    });
    animId = requestAnimationFrame(draw);
  };
  draw();
});

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId);
  if (handleResize) window.removeEventListener("resize", handleResize);
  if (handleMouseMove) window.removeEventListener("mousemove", handleMouseMove);
});
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Allura&display=swap");
html {
  scroll-behavior: auto;
}

html[dir="rtl"] {
  direction: rtl;
}

html[dir="ltr"] {
  direction: ltr;
}

.fade-out-leave-active {
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}

.fade-out-leave-to {
  opacity: 0;
  transform: scale(1.05);
}

@keyframes pulse-slow {
  0%,
  100% {
    transform: scale(1) translate(0, 0);
    opacity: 0.15;
  }
  50% {
    transform: scale(1.15) translate(20px, -20px);
    opacity: 0.25;
  }
}

@keyframes blob-move {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 8s ease-in-out infinite;
}

.animate-blob {
  animation: blob-move 10s ease-in-out infinite;
}

/* Light Theme - Header */
html[data-theme="light"] header > div {
  background: rgba(255, 255, 255, 0.88) !important;
  border-color: rgba(148, 163, 184, 0.25) !important;
  box-shadow: 0 8px 32px rgba(15, 23, 42, 0.07) !important;
}

html[data-theme="light"] header > div:hover {
  border-color: rgba(139, 92, 246, 0.3) !important;
}

/* Logo */
html[data-theme="light"] header a.group span {
  background-image: linear-gradient(
    to right,
    #6366f1,
    #8b5cf6,
    #0e7490
  ) !important;
}

html[data-theme="light"] header a.group:hover span {
  filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.25));
}

/* Navigation Indicator */
html[data-theme="light"] header nav > span:first-child {
  background: linear-gradient(
    to right,
    rgba(139, 92, 246, 0.09),
    rgba(99, 102, 241, 0.08)
  ) !important;
  border-color: rgba(139, 92, 246, 0.2) !important;
  box-shadow: 0 0 14px rgba(139, 92, 246, 0.08) !important;
}

/* Navigation Links */
html[data-theme="light"] header nav a {
  color: #64748b !important;
  box-shadow: none !important;
}

html[data-theme="light"] header nav a:hover {
  background: rgba(139, 92, 246, 0.07) !important;
  color: #6d28d9 !important;
}

html[data-theme="light"] header nav a[class*="bg-emerald-400/15"],
html[data-theme="light"] header nav a[class*="bg-cyan-400/15"] {
  background: rgba(139, 92, 246, 0.11) !important;
  color: #6d28d9 !important;
  border-color: rgba(139, 92, 246, 0.2) !important;
  box-shadow: none !important;
}

/* Language Switcher */
html[data-theme="light"] header div[dir="ltr"].rounded-full {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  box-shadow: none !important;
}

html[data-theme="light"] header div[dir="ltr"].rounded-full > span {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2) !important;
}

html[data-theme="light"]
  header
  div[dir="ltr"].rounded-full
  button:not(.text-slate-950) {
  color: #64748b !important;
}

html[data-theme="light"] header div[dir="ltr"].rounded-full button:hover {
  color: #6d28d9 !important;
}

/* Theme Toggle */
html[data-theme="light"] header button[aria-label="Switch to dark theme"] {
  background: #ffffff !important;
  color: #7c3aed !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06) !important;
}

html[data-theme="light"]
  header
  button[aria-label="Switch to dark theme"]:hover {
  background: #f5f3ff !important;
  border-color: #c4b5fd !important;
}
/* Theme Icon Animation */
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-120deg) scale(0.3);
}

.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(120deg) scale(0.3);
}
/* Responsive Header - All Mobile Devices */
@media (max-width: 640px) {
  header.sticky {
    width: 96% !important;
    top: 8px !important;
  }

  header > div {
    min-height: 58px !important;
    padding: 8px clamp(6px, 2vw, 12px) !important;
    gap: clamp(4px, 1.5vw, 10px) !important;
    flex-wrap: nowrap !important;
  }

  /* Logo */
  header a.group {
    flex-shrink: 1 !important;
    min-width: 0 !important;
  }

  header a.group span {
    font-size: clamp(13px, 4vw, 19px) !important;
  }

  /* Navigation */
  header nav {
    flex: 1 1 auto !important;
    min-width: 0 !important;
    justify-content: center !important;
    gap: 0 !important;
  }

  header nav a {
    flex: 1 1 0 !important;
    min-width: 0 !important;
    padding: 7px clamp(3px, 1vw, 8px) !important;
  }

  header nav a svg {
    width: clamp(12px, 3.5vw, 15px) !important;
    height: clamp(12px, 3.5vw, 15px) !important;
    flex-shrink: 0 !important;
  }

  /* Language and Theme Controls */
  header > div > div:last-child {
    flex-shrink: 0 !important;
    gap: 4px !important;
  }

  header div[dir="ltr"].rounded-full button {
    width: clamp(23px, 7vw, 30px) !important;
    font-size: clamp(9px, 2.8vw, 11px) !important;
  }

  header button[aria-label="Switch to dark theme"],
  header button[aria-label="Switch to light theme"] {
    width: clamp(29px, 8vw, 34px) !important;
    height: clamp(29px, 8vw, 34px) !important;
    flex-shrink: 0 !important;
  }

  header button[aria-label="Switch to dark theme"] svg,
  header button[aria-label="Switch to light theme"] svg {
    width: 15px !important;
    height: 15px !important;
  }
}
</style>

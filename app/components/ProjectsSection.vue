<template>
  <section
    id="projects"
    ref="projectsSection"
    class="relative overflow-hidden bg-slate-950 py-28 scroll-reveal"
  >
    <!-- Background Effects -->
    <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <!-- Grid Pattern -->
      <div
        class="absolute inset-0 opacity-[0.12]"
        style="
          background-image:
            linear-gradient(rgba(45, 212, 191, 0.12) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(45, 212, 191, 0.12) 1px,
              transparent 1px
            );
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        "
      ></div>

      <!-- Emerald Glow -->
      <div
        class="absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-[130px]"
      ></div>

      <!-- Cyan Glow -->
      <div
        class="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[130px]"
      ></div>

      <!-- Bottom Glow -->
      <div
        class="absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-teal-500/10 blur-[130px]"
      ></div>
    </div>
    <canvas
      ref="particleCanvas"
      class="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-60"
    ></canvas>
    <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto mb-16 max-w-2xl text-center">
        <div
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400"
        >
          <span
            class="h-2 w-2 rounded-full bg-emerald-400 animate-dot-pulse"
          ></span>
          {{ t("projects.badge") }}
        </div>
        <h2
          class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          {{ t("projects.titleStart") }}
          <span
            class="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent"
            >{{ t("projects.titleAccent") }}</span
          >
        </h2>
        <p class="mt-4 text-sm text-slate-400 sm:text-base">
          {{ t("projects.subtitle") }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in projects"
          :key="project.id"
          class="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition-all duration-500 hover:-translate-y-1.5 hover:border-emerald-500/50"
        >
          <div
            class="aspect-video overflow-hidden border-b border-slate-800/60 bg-slate-950"
          >
            <img
              :src="src(project.images[0])"
              :alt="locale(project).title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div class="flex flex-grow flex-col p-6 text-start">
            <h3
              class="text-xl font-bold text-white transition-colors duration-300 group-hover:text-emerald-400"
            >
              {{ locale(project).title }}
            </h3>
            <p class="mt-3 flex-grow text-sm leading-relaxed text-slate-400">
              {{ locale(project).description }}
            </p>

            <button
              type="button"
              class="mt-6 w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-emerald-500/20 transition-all duration-300 hover:bg-emerald-400"
              @click="open(project)"
            >
              {{ t("projects.details") }}
            </button>
          </div>
        </article>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="active"
        class="projects-modal fixed inset-0 z-[60] overflow-y-auto bg-slate-950/90 backdrop-blur-sm"
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          class="projects-modal-dialog mx-auto my-10 max-w-4xl rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
        >
          <div class="mb-6 flex items-start justify-between gap-4">
            <div class="text-start">
              <h2 class="text-2xl font-bold text-white sm:text-3xl">
                {{ locale(active).title }}
              </h2>
              <p class="mt-2 text-emerald-300/90">
                {{ locale(active).subtitle }}
              </p>
            </div>
            <button
              type="button"
              class="shrink-0 rounded-xl border border-slate-800 px-3 py-2 text-slate-300 hover:bg-slate-800"
              :aria-label="t('projects.close')"
              @click="close"
            >
              ✕
            </button>
          </div>

          <!-- Gallery -->
          <div
            class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950"
          >
            <div class="relative aspect-video">
              <img
                :src="src(active.images[slide])"
                :alt="locale(active).title"
                class="h-full w-full object-cover"
              />
              <button
                type="button"
                class="absolute start-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/70 px-3 py-2 text-white hover:bg-slate-900"
                @click="move(-1)"
              >
                <span class="inline-block rtl:rotate-180">‹</span>
              </button>
              <button
                type="button"
                class="absolute end-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/70 px-3 py-2 text-white hover:bg-slate-900"
                @click="move(1)"
              >
                <span class="inline-block rtl:rotate-180">›</span>
              </button>
            </div>
            <div class="flex gap-2 overflow-x-auto p-3">
              <button
                v-for="(img, i) in active.images"
                :key="img"
                type="button"
                :class="[
                  'h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition',
                  slide === i
                    ? 'border-emerald-400'
                    : 'border-transparent opacity-60 hover:opacity-100',
                ]"
                @click="slide = i"
              >
                <img
                  :src="src(img)"
                  alt=""
                  class="h-full w-full object-cover"
                />
              </button>
            </div>
          </div>

          <!-- Long description -->
          <div class="mt-8 space-y-4 text-start leading-relaxed text-slate-400">
            <p v-for="(p, i) in locale(active).intro" :key="i">{{ p }}</p>
          </div>

          <!-- Sections -->
          <div class="mt-8 grid gap-6 md:grid-cols-2">
            <div
              v-for="(section, i) in locale(active).sections"
              :key="i"
              class="rounded-2xl border border-slate-800 bg-slate-950/50 p-6 text-start"
            >
              <h4 class="mb-3 font-bold text-white">{{ section.title }}</h4>
              <p
                v-for="(p, j) in section.paragraphs ?? []"
                :key="j"
                class="mb-3 text-sm leading-relaxed text-slate-400"
              >
                {{ p }}
              </p>
              <ul v-if="section.items" class="space-y-2">
                <li
                  v-for="(item, k) in section.items"
                  :key="k"
                  class="flex gap-2 text-sm leading-relaxed text-slate-400"
                >
                  <span
                    class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                  ></span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- FAQ -->
          <div class="mt-8 space-y-3 text-start">
            <div
              v-for="(item, i) in locale(active).faq"
              :key="i"
              class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/50"
            >
              <button
                type="button"
                class="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                :aria-expanded="openFaq === i"
                @click="toggleFaq(i)"
              >
                <span class="text-sm font-semibold text-white sm:text-base">
                  {{ item.q }}
                </span>
                <span
                  :class="[
                    'shrink-0 text-xl text-emerald-400 transition-transform duration-300',
                    openFaq === i ? 'rotate-45' : '',
                  ]"
                >
                  +
                </span>
              </button>
              <div
                v-if="openFaq === i"
                class="px-5 pb-5 text-sm leading-relaxed text-slate-400"
              >
                {{ item.a }}
              </div>
            </div>
          </div>

          <!-- Links -->
          <div class="mt-8 flex flex-wrap gap-3">
            <a
              v-if="active.demo"
              :href="active.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              {{ t("projects.demo") }} ↗
            </a>
            <a
              v-if="active.github"
              :href="active.github"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-xl border border-slate-800 bg-slate-950 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:border-slate-700 hover:bg-slate-800"
            >
              {{ t("projects.github") }}
            </a>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  onUnmounted,
  ref,
  watch,
  type Ref,
} from "vue";
import { projects, type Project, type ProjectLocale } from "~/data/projects";
import type { Lang, Translate } from "~/i18n/messages";

const lang = inject<Ref<Lang>>("lang")!;
const t = inject<Translate>("t")!;
const route = useRoute();
const router = useRouter();

const baseURL = useRuntimeConfig().app.baseURL;
const src = (path: string): string => baseURL.replace(/\/$/, "") + path;

const locale = (p: Project): ProjectLocale => p[lang.value];

const active = ref<Project | null>(null);
const slide = ref(0);
const openFaq = ref<number | null>(null);

const open = (p: Project): void => {
  router.push(`/${lang.value}/projects/${p.id}`);
};

const close = (): void => {
  if (window.history.state?.back) router.back();
  else router.push(`/${lang.value}`);
};

watch(
  () => route.params.id,
  (id) => {
    const project = projects.find((p) => p.id === id);

    active.value = project ?? null;
    slide.value = 0;
    openFaq.value = null;

    if (import.meta.client) {
      document.body.style.overflow = project ? "hidden" : "";
    }
  },
  { immediate: true },
);

const move = (dir: number): void => {
  if (!active.value) return;
  const n = active.value.images.length;
  slide.value = (slide.value + dir + n) % n;
};

const toggleFaq = (i: number): void => {
  openFaq.value = openFaq.value === i ? null : i;
};

const onKey = (e: KeyboardEvent): void => {
  if (e.key === "Escape") close();
};

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  document.body.style.overflow = "";
});

const particleCanvas = ref<HTMLCanvasElement | null>(null);
const projectsSection = ref<HTMLElement | null>(null);
let revealObserver: IntersectionObserver | null = null;

onMounted(() => {
  const section = projectsSection.value;
  if (!section) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion) {
    section.classList.add("is-visible");
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver?.unobserve(entry.target);
        } else {
          // فقط یک بار اجرا می‌شود
        }
      });
    },
    { threshold: 0.1 },
  );

  revealObserver.observe(section);
});

onUnmounted(() => {
  revealObserver?.disconnect();
});

let animId: number | null = null;
let handleResize: (() => void) | null = null;
let handleMouseMove: ((e: MouseEvent) => void) | null = null;

onMounted(() => {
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

  const mouse: {
    x: number | null;
    y: number | null;
    radius: number;
  } = {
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
    color: Math.random() > 0.5 ? "#a78bfa" : "#818cf8",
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
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 * (1 - dist / 110)})`;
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
          ctx.strokeStyle = `rgba(129, 140, 248, ${0.4 * (1 - mDist / mouse.radius)})`;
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

  if (handleResize) {
    window.removeEventListener("resize", handleResize);
  }

  if (handleMouseMove) {
    window.removeEventListener("mousemove", handleMouseMove);
  }
});
</script>
<style scoped>
@keyframes dot-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
    box-shadow: 0 0 4px rgba(52, 211, 153, 0.4);
  }

  50% {
    transform: scale(1.45);
    opacity: 0.65;
    box-shadow: 0 0 12px rgba(52, 211, 153, 0.9);
  }
}

.animate-dot-pulse {
  animation: dot-pulse 1.4s ease-in-out infinite;
}
/* Light Theme - Projects Section */
:global(html[data-theme="light"] #projects) {
  background: #f8fafc !important;
}

/* Grid Pattern */
:global(
  html[data-theme="light"] #projects > div:first-child > div:first-child
) {
  opacity: 0.5 !important;
  background-image:
    linear-gradient(rgba(99, 102, 241, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99, 102, 241, 0.08) 1px, transparent 1px) !important;
}

/* Background Glows */
:global(
  html[data-theme="light"] #projects > div:first-child > div:nth-child(2)
),
:global(
  html[data-theme="light"] #projects > div:first-child > div:nth-child(3)
),
:global(
  html[data-theme="light"] #projects > div:first-child > div:nth-child(4)
) {
  opacity: 0.35 !important;
}

/* Section Badge */
:global(
  html[data-theme="light"] #projects .rounded-full.border-emerald-500\/30
) {
  background: #ede9fe !important;
  border-color: rgba(139, 92, 246, 0.25) !important;
  color: #7c3aed !important;
}

/* Badge Dot */
:global(html[data-theme="light"] #projects .animate-dot-pulse) {
  background: #8b5cf6 !important;
}

/* Section Title */
:global(html[data-theme="light"] #projects h2) {
  color: #0f172a !important;
}

/* Gradient Title */
:global(html[data-theme="light"] #projects h2 span) {
  background-image: linear-gradient(
    to right,
    #7c3aed,
    #6366f1,
    #2563eb
  ) !important;
}

/* Subtitle */
:global(html[data-theme="light"] #projects h2 + p) {
  color: #64748b !important;
}
/* Light Theme - Project Cards */
:global(html[data-theme="light"] #projects article) {
  background: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}

/* Card Hover */
:global(html[data-theme="light"] #projects article:hover) {
  border-color: rgba(139, 92, 246, 0.4) !important;
  box-shadow: 0 12px 28px rgba(99, 102, 241, 0.09);
}

/* Project Image Background */
:global(html[data-theme="light"] #projects article > div:first-child) {
  background: #f1f5f9 !important;
  border-color: #e2e8f0 !important;
}

/* Project Title */
:global(html[data-theme="light"] #projects article h3) {
  color: #0f172a !important;
}

/* Project Title Hover */
:global(html[data-theme="light"] #projects article:hover h3) {
  color: #7c3aed !important;
}

/* Project Description */
:global(html[data-theme="light"] #projects article p) {
  color: #64748b !important;
}

/* Project Details Button */
:global(html[data-theme="light"] #projects article button) {
  background: #7c3aed !important;
  color: #ffffff !important;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.15);
}

/* Button Hover */
:global(html[data-theme="light"] #projects article button:hover) {
  background: #6d28d9 !important;
}
/* Project Details Background - Light Theme */
:global(html[data-theme="light"] .projects-modal) {
  background: #ffffff !important;
}

/* Project Details Background - Dark Theme */
:global(html[data-theme="dark"] .projects-modal) {
  background: #000000 !important;
}

:global(html[data-theme="light"] .projects-modal-dialog) {
  background: #ffffff !important;
  border-color: #e2e8f0 !important;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.12);
}

:global(html[data-theme="light"] .projects-modal-dialog h2),
:global(html[data-theme="light"] .projects-modal-dialog h4) {
  color: #0f172a !important;
}

:global(html[data-theme="light"] .projects-modal-dialog p),
:global(html[data-theme="light"] .projects-modal-dialog li) {
  color: #475569 !important;
}
/* Light Theme - Project Gallery */
:global(html[data-theme="light"] .projects-modal-dialog .aspect-video) {
  background: #f1f5f9 !important;
}

:global(html[data-theme="light"] .projects-modal-dialog .aspect-video) {
  border-color: #e2e8f0 !important;
}

/* Gallery Navigation */
:global(html[data-theme="light"] .projects-modal-dialog .aspect-video button) {
  background: rgba(30, 41, 59, 0.8) !important;
  color: #ffffff !important;
}

/* Gallery Thumbnails */
:global(html[data-theme="light"] .projects-modal-dialog .h-14.w-24) {
  background: #f1f5f9 !important;
}

:global(
  html[data-theme="light"] .projects-modal-dialog .h-14.w-24.border-emerald-400
) {
  border-color: #8b5cf6 !important;
}
/* Light Theme - Project FAQ */
:global(
  html[data-theme="light"]
    .projects-modal-dialog
    .overflow-hidden.rounded-2xl.border
) {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
}

/* FAQ Questions */
:global(
  html[data-theme="light"]
    .projects-modal-dialog
    .overflow-hidden.rounded-2xl.border
    button
    span:first-child
) {
  color: #1e293b !important;
}

/* FAQ Plus Icon */
:global(
  html[data-theme="light"]
    .projects-modal-dialog
    .overflow-hidden.rounded-2xl.border
    button
    span:last-child
) {
  color: #8b5cf6 !important;
}

/* FAQ Answers */
:global(
  html[data-theme="light"]
    .projects-modal-dialog
    .overflow-hidden.rounded-2xl.border
    .pb-5
) {
  color: #64748b !important;
}
/* Light Theme - Project Detail Sections */
:global(html[data-theme="light"] .projects-modal-dialog .grid > div) {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
}

/* Section Headings */
:global(html[data-theme="light"] .projects-modal-dialog .grid > div h4) {
  color: #6d28d9 !important;
}

/* Section Paragraphs */
:global(html[data-theme="light"] .projects-modal-dialog .grid > div p) {
  color: #475569 !important;
}

/* Feature List */
:global(html[data-theme="light"] .projects-modal-dialog .grid > div li) {
  color: #475569 !important;
}

/* Feature Bullets */
:global(
  html[data-theme="light"]
    .projects-modal-dialog
    .grid
    > div
    li
    span:first-child
) {
  background: #8b5cf6 !important;
}
/* Light Theme - Modal Close Button */
:global(
  html[data-theme="light"] .projects-modal-dialog > div:first-child > button
) {
  background: #f1f5f9 !important;
  border-color: #e2e8f0 !important;
  color: #475569 !important;
}

:global(
  html[data-theme="light"]
    .projects-modal-dialog
    > div:first-child
    > button:hover
) {
  background: #ede9fe !important;
  color: #7c3aed !important;
}

/* Demo Button */
:global(html[data-theme="light"] .projects-modal-dialog a.bg-emerald-500) {
  background: #7c3aed !important;
  color: #ffffff !important;
}

:global(
  html[data-theme="light"] .projects-modal-dialog a.bg-emerald-500:hover
) {
  background: #6d28d9 !important;
}

/* GitHub Button */
:global(html[data-theme="light"] .projects-modal-dialog a.border-slate-800) {
  background: #f8fafc !important;
  border-color: #e2e8f0 !important;
  color: #334155 !important;
}

:global(
  html[data-theme="light"] .projects-modal-dialog a.border-slate-800:hover
) {
  background: #ede9fe !important;
  border-color: #c4b5fd !important;
  color: #6d28d9 !important;
}
:global(html:has(.projects-modal)::-webkit-scrollbar),
:global(body:has(.projects-modal)::-webkit-scrollbar) {
  display: none !important;
}

:global(html:has(.projects-modal)),
:global(body:has(.projects-modal)) {
  scrollbar-width: none !important;
}
</style>

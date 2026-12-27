<template>
  <section
    id="about"
    class="relative pt-10 pb-20 md:pt-16 md:pb-32 overflow-hidden scroll-reveal"
  >
    <canvas
      ref="codeRainCanvas"
      class="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
      aria-hidden="true"
    ></canvas>

    <div class="scan-line pointer-events-none"></div>

    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.08),transparent_50%)] pointer-events-none"
    ></div>
    <div
      class="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:grid-rows-[auto_auto_1fr] lg:px-8"
    >
      <AboutProfileCard
        class="order-3 lg:order-none lg:col-start-1 lg:row-span-3 lg:row-start-1"
      />

      <div
        class="about-intro-card relative rounded-2xl border border-emerald-500/20 bg-slate-900/60 backdrop-blur-sm p-6 sm:p-8 shadow-xl shadow-emerald-500/5 order-2 text-center lg:order-none lg:col-start-2 lg:row-start-2"
      >
        <h1
          class="about-intro-title text-base min-[360px]:text-lg sm:text-4xl lg:text-4xl font-black text-white whitespace-nowrap sm:whitespace-normal"
        >
          {{ t("about.intro.greeting") }}
          <br />
          <span
            :class="[
              'bg-clip-text text-transparent',
              lang === 'fa' ? 'bg-gradient-to-l' : 'bg-gradient-to-r',
              'from-emerald-400 to-cyan-400',
            ]"
          >
            {{ t("about.intro.role") }}
          </span>
        </h1>

        <p
          class="about-intro-description mt-6 mx-auto text-base text-slate-400 leading-loose max-w-xl"
        >
          {{ t("about.intro.paragraph") }}
        </p>
      </div>

      <div
        class="order-4 flex flex-col gap-4 lg:order-none lg:col-start-2 lg:row-start-3"
      >
        <div
          class="about-stats-grid grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/15 lg:grid-cols-5"
          role="tablist"
        >
          <button
            v-for="(stat, index) in stats"
            :key="t(stat.labelKey)"
            type="button"
            role="tab"
            :aria-selected="selectedIndex === index"
            :class="[
              'group flex items-center gap-3 p-4 text-start transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60',
              selectedIndex === index
                ? 'bg-cyan-500/15'
                : 'bg-slate-950/90 hover:bg-cyan-500/5',
            ]"
            @click="selectStat(index)"
          >
            <span
              :class="[
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110',
                selectedIndex === index
                  ? 'border-cyan-300/50 bg-cyan-400/20 text-cyan-200'
                  : 'border-white/10 bg-slate-900 text-cyan-300',
              ]"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="stat.icon" />
              </svg>
            </span>
            <span class="flex flex-col">
              <span class="about-stat-value text-lg font-black text-white">{{
                stat.value
              }}</span>
              <span class="about-stat-label text-xs text-slate-400">{{
                t(stat.labelKey)
              }}</span>
            </span>
          </button>
        </div>

        <Transition name="stat-fade" mode="out-in">
          <div
            :key="selectedIndex"
            class="about-stat-detail rounded-2xl border border-cyan-400/15 bg-slate-950/70 p-4 text-start backdrop-blur-sm"
          >
            <p class="about-stat-description text-sm leading-7 text-slate-300">
              {{ t(selectedStat.detailKey) }}
            </p>

            <div v-if="selectedStat.progress !== null" class="mt-3">
              <div
                class="mb-1 flex items-center justify-between text-xs text-slate-400"
              >
                <span>{{ selectedStat.progress }}٪</span>
                <span>{{ t("about.progress") }}</span>
              </div>
              <div class="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  class="h-full rounded-full bg-gradient-to-l from-cyan-400 to-emerald-400 transition-all duration-700"
                  :style="{ width: selectedStat.progress + '%' }"
                ></div>
              </div>
            </div>

            <div v-if="selectedStat.groups" class="mt-3 space-y-3">
              <div v-for="group in selectedStat.groups" :key="group.title">
                <p class="mb-1.5 text-xs text-slate-400">{{ group.title }}</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="item in group.items"
                    :key="item"
                    dir="ltr"
                    class="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs text-cyan-200"
                  >
                    {{ item }}
                  </span>
                </div>
              </div>
            </div>

            <div v-else class="mt-3 flex flex-wrap justify-start gap-2">
              <span
                v-for="tag in selectedStat.tags"
                :key="tag"
                dir="ltr"
                class="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs text-cyan-200"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </Transition>

        <FaqAccordion />

        <div class="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            class="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-cyan-400 to-emerald-400 px-7 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-400/30"
          >
            {{ t("about.cta.projects") }}
            <svg
              class="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14 M11 18l-6-6 6-6" />
            </svg>
          </a>

          <a
            href="#contact"
            class="inline-flex items-center gap-2 px-4 py-3 font-semibold text-cyan-300 underline-offset-8 transition-colors duration-300 hover:text-cyan-200 hover:underline"
          >
            {{ t("about.cta.contact") }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";

const imageError = ref(false);
const t = inject("t");
const lang = inject("lang");

const codeRainCanvas = ref(null);
let revealObserver = null;

let themeObserver = null;
let stopAmbientEffect = null;
const selectedIndex = ref(0);

const stats = computed(() => [
  {
    value: "Full-Stack",
    labelKey: "about.stats.frontend.label",
    detailKey: "about.stats.frontend.detail",
    icon: "M16 18l6-6-6-6 M8 6l-6 6 6 6",
    tags: [],
    progress: null,
  },
  {
    value: "Front-End",
    labelKey: "about.stats.front.label",
    detailKey: "about.stats.front.detail",
    icon: "M3 5h18v12H3z M8 21h8 M12 17v4",
    tags: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Vue.js",
      "Nuxt.js",
      "Next.js",
    ],
    progress: null,
  },
  {
    value: "Back-End",
    labelKey: "about.stats.back.label",
    detailKey: "about.stats.back.detail",
    icon: "M3 4h18v6H3z M3 14h18v6H3z M7 7h.01 M7 17h.01",
    tags: ["Node.js", "Express.js", "NestJS", "REST APIs", "MongoDB", "SQL"],
    progress: null,
  },
  {
    value: "3+",
    labelKey: "about.stats.projects.label",
    detailKey: "about.stats.projects.detail",
    icon: "M3 7h18v12H3z M9 7V5h6v2 M3 12h18",
    tags: ["Portfolio", "Landing"],
    progress: null,
  },
  {
    value: "2+",
    labelKey: "about.stats.years.label",
    detailKey: "about.stats.years.detail",
    icon: "M12 7v5l3 2 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
    progress: null,
  },
]);

const selectedStat = computed(() => stats.value[selectedIndex.value]);

const selectStat = (index) => {
  selectedIndex.value = index;
};

function startCodeRain(canvas) {
  const ctx = canvas.getContext("2d");
  const symbols = [
    "{",
    "}",
    "(",
    ")",
    "[",
    "]",
    "<",
    ">",
    "=>",
    "==",
    "!=",
    "&&",
    "||",
    "++",
    "--",
    "+=",
    "?:",
    "??",
    "/",
    "\\",
    ";",
    ":",
    "$",
    "#",
    "@",
    "*",
    "%",
    "~",
    "_",
    "//",
    "0",
    "1",
    "01",
    "10",
    "fn",
    "if",
    "do",
    "OK",
  ];

  const fontSize = 22;
  const trailLength = 50;

  let columns = [];
  let width = 0;
  let height = 0;
  let frameId = 0;
  let lastTime = 0;

  const randomSymbol = () =>
    symbols[Math.floor(Math.random() * symbols.length)];

  function createColumn() {
    return {
      y: -Math.random() * height,
      speed: 70 + Math.random() * 90,
      cell: 0,
      chars: Array.from({ length: trailLength }, randomSymbol),
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const newWidth = canvas.offsetWidth;
    const newHeight = canvas.offsetHeight;

    if (
      newWidth === width &&
      newHeight === height &&
      canvas.width === newWidth * dpr
    )
      return;

    width = newWidth;
    height = newHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${fontSize}px monospace`;

    const count = Math.floor(width / fontSize);
    if (count > columns.length) {
      while (columns.length < count) columns.push(createColumn());
    } else {
      columns.length = count;
    }
  }

  function draw(time) {
    frameId = requestAnimationFrame(draw);
    const dt = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    columns.forEach((col, i) => {
      col.y += col.speed * dt;

      const cell = Math.floor(col.y / fontSize);
      if (cell !== col.cell) {
        col.chars.unshift(randomSymbol());
        col.chars.pop();
        col.cell = cell;
      }

      for (let k = 0; k < trailLength; k++) {
        const y = col.y - k * fontSize;
        if (y < -fontSize || y > height) continue;
        ctx.globalAlpha = (1 - k / trailLength) ** 2;
        ctx.fillStyle = k === 0 ? "#6ee7b7" : "#10b981";
        ctx.fillText(col.chars[k], i * fontSize, y);
      }

      if (col.y - trailLength * fontSize > height) {
        Object.assign(col, createColumn(), {
          y: -Math.random() * height * 0.5,
        });
      }
    });

    ctx.globalAlpha = 1;
  }

  resize();
  window.addEventListener("resize", resize);
  frameId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
  };
}

function startBubbles(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let frameId = 0;
  let lastTime = 0;
  let bubbles = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = canvas.offsetWidth;
    height = canvas.offsetHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createBubble = () => {
    const radius = 5 + Math.random() * 22;

    return {
      x: Math.random() * width,
      y: height + radius,
      radius,
      size: 0.05,
      opacity: 0,
      speed: 25 + Math.random() * 45,
      drift: (Math.random() - 0.5) * 25,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.5 + Math.random(),
      hue: 265 + Math.random() * 45,
    };
  };

  const spawnBubble = () => {
    if (bubbles.length < 35) {
      bubbles.push(createBubble());
    }
  };

  const drawBubble = (bubble) => {
    const r = bubble.radius * bubble.size;

    if (r <= 0) return;

    ctx.save();
    ctx.globalAlpha = bubble.opacity;

    const gradient = ctx.createRadialGradient(
      bubble.x - r * 0.35,
      bubble.y - r * 0.4,
      0,
      bubble.x,
      bubble.y,
      r,
    );

    gradient.addColorStop(0, "rgba(167,139,250,0.55)");
    gradient.addColorStop(0.35, `hsla(${bubble.hue},90%,70%,0.32)`);
    gradient.addColorStop(0.75, `hsla(${bubble.hue + 10},85%,55%,0.20)`);
    gradient.addColorStop(1, "rgba(124,58,237,0.08)");

    ctx.beginPath();
    ctx.arc(bubble.x, bubble.y, r, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = `hsla(${bubble.hue},95%,58%,0.8)`;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // انعکاس نور روی حباب
    ctx.beginPath();
    ctx.arc(bubble.x - r * 0.3, bubble.y - r * 0.3, r * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(196,181,253,0.75)";
    ctx.fill();

    ctx.restore();
  };

  const draw = (time) => {
    frameId = requestAnimationFrame(draw);

    const dt = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    if (Math.random() < 0.2) spawnBubble();

    bubbles.forEach((bubble) => {
      bubble.phase += bubble.phaseSpeed * dt;
      bubble.y -= bubble.speed * dt;
      bubble.x += (bubble.drift + Math.sin(bubble.phase) * 12) * dt;

      // ساخته شدن تدریجی حباب
      bubble.size = Math.min(1, bubble.size + dt * 1.5);
      bubble.opacity = Math.min(0.65, bubble.opacity + dt * 0.8);

      // محو شدن نزدیک بالای صفحه
      if (bubble.y < height * 0.25) {
        bubble.opacity = Math.max(0, bubble.opacity - dt * 0.18);
      }

      drawBubble(bubble);
    });

    bubbles = bubbles.filter(
      (bubble) => bubble.y > -bubble.radius * 2 && bubble.opacity > 0.01,
    );
  };

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 12; i++) {
    const bubble = createBubble();
    bubble.y = Math.random() * height;
    bubble.size = 0.5 + Math.random() * 0.5;
    bubble.opacity = 0.3 + Math.random() * 0.3;
    bubbles.push(bubble);
  }

  frameId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("resize", resize);
  };
}

const onImageError = () => {
  imageError.value = true;
};
onMounted(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const syncAmbientEffect = () => {
    stopAmbientEffect?.();
    stopAmbientEffect = null;

    if (reduceMotion || !codeRainCanvas.value) return;

    const isLight = document.documentElement.dataset.theme === "light";

    stopAmbientEffect = isLight
      ? startBubbles(codeRainCanvas.value)
      : startCodeRain(codeRainCanvas.value);
  };

  syncAmbientEffect();

  themeObserver = new MutationObserver(syncAmbientEffect);

  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const section = document.querySelector(".scroll-reveal");

  if (section) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.1,
      },
    );

    revealObserver.observe(section);
  }
});

onUnmounted(() => {
  revealObserver?.disconnect();
  themeObserver?.disconnect();
  stopAmbientEffect?.();
});
</script>

<style>
.stat-fade-enter-active,
.stat-fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.stat-fade-enter-from,
.stat-fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

@keyframes float-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-float-slow {
    animation: none;
  }
}

@keyframes blob-float {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(60px, -60px) scale(1.25);
  }
  66% {
    transform: translate(-40px, 40px) scale(0.9);
  }
}
.animate-blob {
  animation: blob-float 12s infinite ease-in-out;
}
.animation-delay-2000 {
  animation-delay: 2s;
}
.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes scanline {
  0% {
    top: -10%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    top: 110%;
    opacity: 0;
  }
}
.scan-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(52, 211, 153, 0.4),
    transparent
  );
  animation: scanline 8s linear infinite;
}

.glitch-wrapper {
  position: relative;
  display: inline-block;
  font-family: "Courier New", monospace;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.glitch-wrapper::before,
.glitch-wrapper::after {
  content: attr(data-text);
  position: absolute;
  inset: 0;
  opacity: 0;
}

.glitch-wrapper::before {
  color: #f43f5e;
  animation: glitch-anim-1 3s infinite linear alternate-reverse;
}

.glitch-wrapper::after {
  color: #22d3ee;
  animation: glitch-anim-2 2.5s infinite linear alternate-reverse;
}

.glitch-text {
  color: #34d399;
  text-shadow: 0 0 12px rgba(52, 211, 153, 0.6);
}

@keyframes glitch-anim-1 {
  0%,
  88%,
  100% {
    opacity: 0;
    transform: translate(0);
  }
  90% {
    opacity: 0.8;
    transform: translate(-3px, 1px);
    clip-path: inset(20% 0 40% 0);
  }
  93% {
    opacity: 0.8;
    transform: translate(3px, -1px);
    clip-path: inset(60% 0 10% 0);
  }
  96% {
    opacity: 0.8;
    transform: translate(-2px, 0);
    clip-path: inset(0 0 70% 0);
  }
}

@keyframes glitch-anim-2 {
  0%,
  85%,
  100% {
    opacity: 0;
    transform: translate(0);
  }
  87% {
    opacity: 0.7;
    transform: translate(3px, -1px);
    clip-path: inset(40% 0 30% 0);
  }
  91% {
    opacity: 0.7;
    transform: translate(-3px, 1px);
    clip-path: inset(10% 0 60% 0);
  }
  95% {
    opacity: 0.7;
    transform: translate(2px, 0);
    clip-path: inset(70% 0 5% 0);
  }
}
/* Scroll Reveal Animation */
.scroll-reveal {
  opacity: 0;
  transform: translateY(45px) scale(0.98);
  filter: blur(6px);
  transition:
    opacity 2s ease,
    transform 2s cubic-bezier(0.16, 1, 0.3, 1),
    filter 2s ease;
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
/* Light Theme - About Intro */
html[data-theme="light"] #about .about-intro-card {
  background: rgba(255, 255, 255, 0.88);
  border-color: rgba(16, 185, 129, 0.22);
  box-shadow: 0 12px 35px rgba(5, 150, 105, 0.08);
}

html[data-theme="light"] #about .about-intro-title {
  color: #0f172a;
}

html[data-theme="light"] #about .about-intro-description {
  color: #475569;
}

/* Light Theme - About Stats */
html[data-theme="light"] #about .about-stats-grid {
  border-color: rgba(8, 145, 178, 0.2);
  background: rgba(8, 145, 178, 0.12);
}

html[data-theme="light"] #about .about-stat-detail {
  background: rgba(255, 255, 255, 0.88);
  border-color: rgba(8, 145, 178, 0.2);
  box-shadow: 0 10px 30px rgba(8, 145, 178, 0.06);
}

/* Light Theme - About Stats Text */
html[data-theme="light"] #about .about-stat-value {
  color: #0f172a;
}

html[data-theme="light"] #about .about-stat-label {
  color: #64748b;
}

html[data-theme="light"] #about .about-stat-description {
  color: #334155;
}

/* Light Theme - About Stats Buttons */
html[data-theme="light"] #about [role="tablist"] > button {
  background: rgba(255, 255, 255, 0.9) !important;
  border-color: rgba(8, 145, 178, 0.15);
}

html[data-theme="light"] #about [role="tablist"] > button:hover {
  background: rgba(8, 145, 178, 0.07) !important;
}

html[data-theme="light"]
  #about
  [role="tablist"]
  > button[class*="bg-cyan-500/15"] {
  background: rgba(8, 145, 178, 0.15) !important;
}

html[data-theme="light"] #about [role="tablist"] > button .text-white {
  color: #0f172a;
}

html[data-theme="light"] #about [role="tablist"] > button .text-slate-400 {
  color: #64748b;
}

/* Light Theme - Stats Skill Tags */
html[data-theme="light"] #about .about-stat-detail span.rounded-full {
  background: rgba(8, 145, 178, 0.07);
  border-color: rgba(8, 145, 178, 0.25);
  color: #0e7490;
}

/* Light Theme - Progress Track */
html[data-theme="light"] #about .about-stat-detail .bg-slate-800 {
  background: #e2e8f0;
}
/* Light Theme - Stats Button Hover */
html[data-theme="light"] #about [role="tablist"] > button:hover {
  background: linear-gradient(
    135deg,
    rgba(20, 184, 166, 0.16),
    rgba(16, 185, 129, 0.12)
  ) !important;
  box-shadow: inset 0 0 0 1px rgba(13, 148, 136, 0.2);
}

html[data-theme="light"] #about [role="tablist"] > button:hover .text-white,
html[data-theme="light"] #about [role="tablist"] > button:hover .text-cyan-200 {
  color: #0f766e !important;
}

/* Light Theme - Stats Button Hover */
html[data-theme="light"] #about [role="tablist"] > button:hover {
  background: rgba(255, 255, 255, 0.65) !important;
  box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.12);
}

/* Light Theme - Active Stats Button */
html[data-theme="light"]
  #about
  [role="tablist"]
  > button[class*="bg-cyan-500/15"] {
  background: rgba(255, 255, 255, 0.45) !important;
  box-shadow: inset 0 0 0 1px rgba(148, 163, 184, 0.18);
}

/* Active Stats Text */
html[data-theme="light"]
  #about
  [role="tablist"]
  > button[class*="bg-cyan-500/15"]
  .text-white {
  color: #0f172a !important;
}

/* Active Stats Icon */
html[data-theme="light"]
  #about
  [role="tablist"]
  > button[class*="bg-cyan-500/15"]
  > span {
  background: rgba(255, 255, 255, 0.75);
  border-color: rgba(148, 163, 184, 0.25);
  color: #334155;
}
/* Light Theme - About Intro Purple */
html[data-theme="light"] #about .about-intro-card {
  background: rgba(255, 255, 255, 0.92) !important;
  border-color: rgba(139, 92, 246, 0.22) !important;
  box-shadow: 0 12px 35px rgba(124, 58, 237, 0.07) !important;
}

/* Intro Title Gradient */
html[data-theme="light"] #about .about-intro-title span {
  background-image: linear-gradient(to right, #8b5cf6, #6366f1) !important;
}

/* Intro Description */
html[data-theme="light"] #about .about-intro-description {
  color: #475569 !important;
}
/* Light Theme - About Stats Purple */
html[data-theme="light"] #about .about-stats-grid {
  background: rgba(139, 92, 246, 0.12) !important;
  border-color: rgba(139, 92, 246, 0.2) !important;
}

html[data-theme="light"] #about [role="tablist"] > button {
  background: #ffffff !important;
}

html[data-theme="light"] #about [role="tablist"] > button:hover {
  background: #f5f3ff !important;
}

html[data-theme="light"]
  #about
  [role="tablist"]
  > button[aria-selected="true"] {
  background: #ede9fe !important;
}

html[data-theme="light"] #about [role="tablist"] > button > span:first-child {
  border-color: rgba(139, 92, 246, 0.25) !important;
  background: #f5f3ff !important;
  color: #7c3aed !important;
}

html[data-theme="light"] #about .about-stat-value {
  color: #0f172a !important;
}

html[data-theme="light"] #about .about-stat-label {
  color: #64748b !important;
}
/* Light Theme - About Bottom Buttons */

/* Projects Button */
html[data-theme="light"] #about a[href="#projects"] {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  color: #ffffff !important;
  box-shadow: 0 6px 18px rgba(124, 58, 237, 0.2) !important;
}

html[data-theme="light"] #about a[href="#projects"]:hover {
  background: linear-gradient(135deg, #7c3aed, #4f46e5) !important;
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.3) !important;
}

/* Contact Button */
html[data-theme="light"] #about a[href="#contact"] {
  color: #7c3aed !important;
  border-color: rgba(139, 92, 246, 0.3) !important;
}

html[data-theme="light"] #about a[href="#contact"]:hover {
  background: rgba(139, 92, 246, 0.08) !important;
  color: #6d28d9 !important;
  border-color: rgba(139, 92, 246, 0.5) !important;
}
</style>

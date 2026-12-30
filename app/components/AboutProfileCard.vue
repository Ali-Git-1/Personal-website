<template>
  <aside class="z-20 self-start lg:sticky lg:top-6">
    <div
      class="profile-card relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-slate-900/60 p-6 text-center shadow-xl shadow-emerald-500/5 backdrop-blur-sm"
    >
      <div class="mb-6 flex flex-col items-center">
        <div
          class="profile-photo-frame animate-float-slow rounded-2xl bg-white/5 p-1.5 shadow-2xl shadow-emerald-500/20 ring-1 ring-white/10"
        >
          <img
            v-if="!imageError"
            src="/me.webp"
            :alt="t('profile.imageAlt')"
            class="profile-photo-dark h-32 w-32 rounded-xl object-cover object-top sm:h-40 sm:w-40"
            @error="onImageError"
          />

          <img
            v-if="!imageError"
            src="/me-light.webp"
            :alt="t('profile.imageAlt')"
            class="profile-photo-light h-32 w-32 rounded-xl object-cover object-top sm:h-40 sm:w-40"
            @error="onImageError"
          />
        </div>

        <span
          class="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/20 bg-slate-900/60 px-4 py-1.5 text-sm text-emerald-300"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
            ></span>
            <span
              class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"
            ></span>
          </span>
          {{ t("profile.status") }}
        </span>
      </div>

      <span
        class="pointer-events-none absolute end-0 top-6 bottom-6 w-1 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400"
      ></span>

      <div class="flex flex-col items-center text-center">
        <p class="text-xl font-black text-white">{{ t("profile.name") }}</p>

        <p class="mt-1 text-sm text-emerald-300">{{ t("profile.role") }}</p>

        <p
          class="mt-3 flex w-full flex-row items-center justify-center gap-2 text-sm text-slate-400"
        >
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path :d="icons.pin" />
          </svg>
          <span> {{ t("profile.location") }}</span>
        </p>
      </div>

      <ul
        class="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm text-slate-300"
      >
        <li
          v-for="item in education"
          :key="item.key"
          class="flex flex-row items-center justify-center gap-2"
        >
          <svg class="icon text-emerald-300" viewBox="0 0 24 24">
            <path :d="item.icon" />
          </svg>
          <span>{{ t(item.key) }}</span>
        </li>
      </ul>

      <div class="mt-6 border-t border-white/10 pt-6">
        <p class="mb-4 text-sm font-bold text-white">
          {{ t("profile.availabilityTitle") }}
        </p>

        <div class="flex flex-wrap justify-center gap-2">
          <span
            v-for="item in availability"
            :key="item"
            class="chip rounded-full border border-emerald-500/20 px-3 py-1.5 text-xs text-emerald-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-emerald-200"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <div class="mt-6 border-t border-white/10 pt-6">
        <p class="mb-4 text-sm font-bold text-white">
          {{ t("profile.contactTitle") }}
        </p>

        <ul class="flex flex-col items-center gap-2">
          <li v-for="link in contacts" :key="link.labelKey" class="w-full">
            <a
              :href="link.href"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              :aria-label="t(link.labelKey)"
              class="contact-link group flex w-full items-center justify-center gap-3 rounded-xl border border-transparent px-3 py-3 text-sm text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/20 hover:bg-emerald-500/5 hover:text-emerald-300"
            >
              <svg
                class="icon shrink-0 text-emerald-400 transition-transform duration-300 group-hover:scale-110"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path :d="icons[link.icon]" />
              </svg>

              <span dir="ltr" class="truncate">
                {{ link.text }}
              </span>
            </a>
          </li>
        </ul>
      </div>

      <a
        href="/resume-persian.pdf"
        download
        class="resume-btn mt-6 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-400 py-3 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/20 active:translate-y-0"
      >
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="icons.download" />
        </svg>
        {{ t("profile.resumeFa") }}
      </a>
      <a
        href="/resume-english.pdf"
        download
        class="resume-btn mt-6 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-400 to-cyan-400 py-3 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/20 active:translate-y-0"
      >
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="icons.download" />
        </svg>
        {{ t("profile.resumeEn") }}
      </a>
    </div>
  </aside>
</template>

<script setup>
const t = inject("t");
const lang = inject("lang");

const education = computed(() => [
  { icon: icons.palette, key: "profile.education.0" },
  { icon: icons.cap, key: "profile.education.1" },
]);
const icons = {
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",

  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z",

  palette:
    "M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 2 2 0 0 1 1.7-3h1.6A5 5 0 0 0 23 10c0-4-5-7-11-7Z M7.5 10h.01 M10.5 7h.01 M15.5 7h.01 M18.5 10h.01",

  cap: "M22 10 12 5 2 10l10 5 10-5ZM6 12v5c4 3 8 3 12 0v-5M22 10v6",

  github:
    "M9 19c-4 1-4-2-6-2m12 4v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 3.77 5.07 5.07 0 0 0 18.91 0S17.73-.35 15 1.67a13.38 13.38 0 0 0-7 0C5.27-.35 4.09 0 4.09 0A5.07 5.07 0 0 0 4 3.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 17.13V21",

  linkedin:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",

  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z",

  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm18 2-10 7L2 6",

  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
};

const availability = computed(() => [
  t("profile.availability.0"),
  t("profile.availability.1"),
  t("profile.availability.2"),
]);

const contacts = [
  {
    labelKey: "profile.labels.github",
    text: "github.com/Ali-Git-1",
    href: "https://github.com/Ali-Git-1",
    icon: "github",
    external: true,
  },
  {
    labelKey: "profile.labels.linkedin",
    text: "ali-arabpour-b6b10343b",
    href: "https://www.linkedin.com/in/ali-arabpour-b6b10343b/",
    icon: "linkedin",
    external: true,
  },
  {
    labelKey: "profile.labels.phone",
    text: "09178975867",
    href: "tel:09178975867",
    icon: "phone",
  },
  {
    labelKey: "profile.labels.email",
    text: "1qoo.ali.oop1@gmail.com",
    href: "mailto:1qoo.ali.oop1@gmail.com",
    icon: "mail",
  },
];
</script>

<style scoped>
.icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;

  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
/* Light Theme - Profile Card */
:global(html[data-theme="light"] .profile-card) {
  background: rgba(255, 255, 255, 0.92) !important;
  border-color: rgba(148, 163, 184, 0.25) !important;
  box-shadow: 0 12px 35px rgba(15, 23, 42, 0.07) !important;
  color: #0f172a;
}
/* Light Theme - Profile Text */
:global(html[data-theme="light"] .profile-card .text-white) {
  color: #0f172a !important;
}

:global(html[data-theme="light"] .profile-card .text-slate-300) {
  color: #334155 !important;
}

:global(html[data-theme="light"] .profile-card .text-slate-400) {
  color: #64748b !important;
}

:global(html[data-theme="light"] .profile-card .text-emerald-300) {
  color: #7c3aed !important;
}
/* Light Theme - Availability Status */
:global(html[data-theme="light"] .profile-card > div:first-child > span) {
  color: #ffffff !important;
}

/* Light Theme - Resume Buttons */
:global(html[data-theme="light"] .profile-card .resume-btn) {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  color: #ffffff !important;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.18);
}

:global(html[data-theme="light"] .profile-card .resume-btn:hover) {
  background: linear-gradient(135deg, #7c3aed, #4f46e5) !important;
  box-shadow: 0 8px 22px rgba(124, 58, 237, 0.25);
}
/* Light Theme - Status Indicator */
:global(html[data-theme="light"] .profile-card .bg-emerald-400) {
  background-color: #a78bfa !important;
}

/* Light Theme - Vertical Accent */
:global(html[data-theme="light"] .profile-card > span.pointer-events-none) {
  background: linear-gradient(to bottom, #8b5cf6, #6366f1) !important;
}

/* Light Theme - Icons */
:global(html[data-theme="light"] .profile-card .icon.text-emerald-300),
:global(html[data-theme="light"] .profile-card .icon.text-emerald-400) {
  color: #8b5cf6 !important;
}
/* Light Theme - Profile Photo */
:global(html[data-theme="light"] .profile-photo-dark) {
  display: none;
}

:global(html[data-theme="light"] .profile-photo-frame) {
  background: #ffffff !important;
  box-shadow: 0 0 22px rgba(139, 92, 246, 0.18) !important;
  outline: 1px solid rgba(139, 92, 246, 0.35);
}

:global(html[data-theme="light"] .profile-photo-frame img) {
  border-color: #8b5cf6;
}

:global(html[data-theme="dark"] .profile-photo-light) {
  display: none;
}
</style>

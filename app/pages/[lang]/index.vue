<template>
  <div>
    <ProjectsSection />
  </div>
</template>

<script setup lang="ts">
import { inject, type Ref } from "vue";
import { createError } from "h3";
import type { Lang, Translate } from "~/i18n/messages";
import ProjectsSection from "~/components/ProjectsSection.vue";

const route = useRoute();

if (route.params.lang !== "fa" && route.params.lang !== "en") {
  throw createError({
    statusCode: 404,
    statusMessage: "Page Not Found",
  });
}

const lang = inject<Ref<Lang>>("lang")!;
const t = inject<Translate>("t")!;
</script>

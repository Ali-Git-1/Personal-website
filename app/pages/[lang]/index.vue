<template>
  <div>
    <ProjectsSection />
  </div>
</template>

<script setup lang="ts">
import { inject, type Ref } from "vue";
import type { Lang, Translate } from "~/i18n/messages";
import ProjectsSection from "~/components/ProjectsSection.vue";

const lang = inject<Ref<Lang>>("lang")!;
const t = inject<Translate>("t")!;
</script>

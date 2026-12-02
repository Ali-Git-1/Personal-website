<template>
  <div class="pt-24 pb-16 px-3 sm:px-6">
    <div v-if="project" class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-4">
        {{ project.subtitle?.[lang] || project.name }}
      </h1>
      <p>{{ project.description?.[lang] }}</p>
    </div>
    <div v-else class="text-center">
      <p>{{ t("common.notFound") }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, inject, computed } from "vue";
import { useRoute } from "vue-router";
import type { Lang, Translate } from "~/i18n/messages";
import { projects } from "~/data/projects";
import type { Project } from "~/data/projects";

const route = useRoute();
const lang = inject<Ref<Lang>>("lang")!;
const t = inject<Translate>("t")!;

const projectId = computed(() => route.params.id as string);
const project = computed(() => projects.find((p) => p.id === projectId.value));
</script>

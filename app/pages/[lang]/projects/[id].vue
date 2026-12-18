<template>
  <ProjectsSection />
</template>

<script setup lang="ts">
import { createError } from "h3";
import { projects } from "~/data/projects";
import ProjectsSection from "~/components/ProjectsSection.vue";

const route = useRoute();

if (route.params.lang !== "fa" && route.params.lang !== "en") {
  throw createError({
    statusCode: 404,
    statusMessage: "Page Not Found",
  });
}

if (!projects.some((project) => project.id === route.params.id)) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project Not Found",
  });
}
</script>

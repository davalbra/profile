<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next"
import { projects, services } from "@/utils/portfolio"
import PortfolioDetail from "@/components/portfolio/Detail.vue"
import ProjectArt from "@/components/portfolio/ProjectArt.vue"

definePageMeta({ layout: "portfolio", key: (route) => route.path })
const route = useRoute()
const project = projects.find((item) => item.slug === route.params.slug)
if (!project)
  throw createError({
    statusCode: 404,
    statusMessage: "Proyecto no encontrado",
  })
const service = services.find((item) => item.slug === project.service)!
usePortfolioSeo({
  path: "/proyectos/" + project.slug,
  name: project.name,
  title: project.name + " · " + project.category + " | David Bravo",
  description: project.description,
  type: "CreativeWork",
  section: "Proyectos",
})
</script>

<template>
  <PortfolioDetail
    section="Proyectos"
    :name="project.name"
    :title="project.title"
    :intro="project.challenge"
    :steps="project.steps"
    :takeaway="project.takeaway"
    :related="{
      label: 'Servicio relacionado',
      title: service.name,
      href: '/servicios/' + service.slug,
    }"
  >
    <div class="role">
      <h2>Mi experiencia en el proyecto</h2>
      <p>{{ project.role }}</p>
    </div>
    <template #aside>
      <figure>
        <ProjectArt :slug="project.slug" />
        <figcaption>Ilustración del proyecto con datos de ejemplo.</figcaption>
      </figure>
      <ul class="stack" aria-label="Tecnologías">
        <li v-for="tool in project.stack" :key="tool">{{ tool }}</li>
      </ul>
      <a :href="project.url" class="pf-text"
        >{{ project.link }} <ArrowUpRight :size="18"
      /></a>
    </template>
  </PortfolioDetail>
</template>

<style scoped>
figcaption {
  color: var(--muted);
  font-size: 13px;
  margin-top: 10px;
}
.stack {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.stack li {
  padding: 5px 11px;
  border: 1px solid var(--line);
  border-radius: 7px;
  font: 14px/1.5 var(--mono);
}
.pf-text {
  justify-self: start;
}
</style>

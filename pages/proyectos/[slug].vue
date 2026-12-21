<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next"
import { projects, services } from "@/utils/portfolio"
import PortfolioDetail from "@/components/portfolio/Detail.vue"
import ProjectGallery from "@/components/portfolio/ProjectGallery.vue"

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
  images: project.gallery,
  section: "Proyectos",
})
</script>

<template>
  <PortfolioDetail
    section="Proyectos"
    :name="project.name"
    :title="project.title"
    :intro="project.summary"
    :steps="project.steps"
    :takeaway="project.takeaway"
    :related="{
      label: 'Servicio relacionado',
      title: service.name,
      href: '/servicios/' + service.slug,
    }"
  >
    <template #visit>
      <a :href="project.url" class="pf-text"
        >{{ project.link }} <ArrowUpRight :size="18"
      /></a>
    </template>
    <template #gallery>
      <ProjectGallery :name="project.name" :images="project.gallery" />
    </template>
    <section>
      <h2>El reto</h2>
      <p>{{ project.challenge }}</p>
    </section>
    <section>
      <h2>Mi experiencia en el proyecto</h2>
      <p>{{ project.role }}</p>
    </section>
    <template #aside>
      <ul class="stack" aria-label="Tecnologías">
        <li v-for="tool in project.stack" :key="tool">{{ tool }}</li>
      </ul>
    </template>
  </PortfolioDetail>
</template>

<style scoped>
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
  margin-top: 14px;
}
</style>
